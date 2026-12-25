"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase-browser";
import { albanianCities } from "../data/cities";
import BrandModelSelect from "@/components/BrandModelSelect";
import { registerWithoutEmail } from "@/app/auth/register-action";
import { authErrorText, isEmailSendError, isUnconfirmed } from "@/lib/auth-errors";
import { prepareGuestUploads, insertGuestVehicle, type GuestVehicleInput } from "@/app/shto-mjet/actions";

const vehicleCategories: string[] = ["Makinë", "Kamion", "Motor", "Varkë", "Trailer", "Tjetër"];

const tireOptions = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

const MAX_PHOTOS = 10;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

interface FormState {
  category: string;
  brand: string;
  model: string;
  year: string;
  km: string;
  color: string;
  price: string;
  fuel: string;
  transmission: string;
  city: string;
  tire_condition: string;
  exchange: string;
  hp: string;
  engine_cc: string;
  consumption: string;
  doors: string;
  phone: string;
  description: string;
}

const initialForm: FormState = {
  category: "", brand: "", model: "", year: "", km: "", color: "",
  price: "", fuel: "Naftë", transmission: "Automatik", city: "",
  tire_condition: "", exchange: "", hp: "", engine_cc: "", consumption: "",
  doors: "", phone: "", description: "",
};

type Photo = { file: File; preview: string };

function fileExt(file: File) {
  return file.name.split(".").pop() ?? "jpg";
}

async function uploadAsUser(supabase: SupabaseClient, userId: string, photos: Photo[]) {
  const urls: string[] = [];
  for (const { file } of photos) {
    const path = `${userId}/${Date.now()}_${Math.random().toString(36).slice(2)}.${fileExt(file)}`;
    const { error } = await supabase.storage.from("vehicle-images").upload(path, file);
    if (!error) {
      const { data: { publicUrl } } = supabase.storage.from("vehicle-images").getPublicUrl(path);
      urls.push(publicUrl);
    }
  }
  return urls;
}

export default function VehicleForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialForm);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  // null = ende duke kontrolluar; false = vizitor pa llogari
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [authMode, setAuthMode] = useState<"register" | "login">("register");
  const [account, setAccount] = useState({ emri: "", email: "", password: "" });
  const [pendingEmail, setPendingEmail] = useState(""); // u publikua, pret konfirmimin e emailit
  const [emailDelayed, setEmailDelayed] = useState(false);
  const createdAccount = useRef<{ email: string; id: string } | null>(null); // llogari e krijuar, nëse publikimi dështoi pas saj

  useEffect(() => {
    createClient().auth.getUser().then(({ data: { user } }) => setLoggedIn(!!user));
  }, []);

  // Liro URL-të e preview-ve kur largohet nga faqja
  const photosRef = useRef<Photo[]>([]);
  useEffect(() => { photosRef.current = photos; }, [photos]);
  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.preview)), []);

  const selectClass = "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500 bg-white";
  const inputClass  = "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500";
  const labelClass  = "text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block";

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function handleImageFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    if (photos.length + files.length > MAX_PHOTOS) {
      setError(`Maksimumi ${MAX_PHOTOS} foto.`);
      return;
    }
    const tooBig = files.filter((f) => f.size > MAX_PHOTO_BYTES);
    if (tooBig.length) setError("Disa foto janë më të mëdha se 5 MB dhe u anashkaluan.");
    const added = files
      .filter((f) => f.size <= MAX_PHOTO_BYTES && f.type.startsWith("image/"))
      .map((file) => ({ file, preview: URL.createObjectURL(file) }));
    setPhotos((p) => [...p, ...added].slice(0, MAX_PHOTOS));
  }

  function removeImage(i: number) {
    URL.revokeObjectURL(photos[i].preview);
    setPhotos((p) => p.filter((_, j) => j !== i));
  }

  function buildVehicle(images: string[]): GuestVehicleInput {
    return {
      category:       form.category,
      brand:          form.brand.trim(),
      model:          form.model.trim(),
      year:           Number(form.year),
      km:             Number(form.km) || 0,
      color:          form.color,
      price:          Number(form.price),
      fuel:           form.fuel,
      transmission:   form.transmission,
      city:           form.city || null,
      tire_condition: form.tire_condition ? Number(form.tire_condition) : null,
      exchange:       form.exchange || null,
      hp:             Number(form.hp) || 0,
      engine_cc:      Number(form.engine_cc) || 0,
      consumption:    Number(form.consumption) || 0,
      description:    form.description || null,
      doors:          form.doors ? Number(form.doors) : null,
      phone:          form.phone || null,
      images,
    };
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.category) {
      setError("Zgjidh llojin e mjetit.");
      return;
    }
    if (!form.brand.trim() || !form.model.trim() || !form.price || !form.year) {
      setError("Plotëso fushat: Marka, Modeli, Viti, Çmimi.");
      return;
    }
    if (!form.phone.trim()) {
      setError("Numri i telefonit është i detyrueshëm.");
      return;
    }
    if (!loggedIn) {
      if (!account.email.trim() || !account.password) {
        setError("Emaili dhe fjalëkalimi janë të detyrueshëm që të menaxhosh njoftimin më vonë.");
        return;
      }
      if (authMode === "register" && account.password.length < 8) {
        setError("Fjalëkalimi duhet të ketë minimum 8 karaktere.");
        return;
      }
    }

    setSaving(true);
    try {
      const supabase = createClient();
      let { data: { user } } = await supabase.auth.getUser();
      let pendingUserId: string | null = null;

      // 1. Vizitori: hyr ose krijo llogari me emailin e dhënë
      if (!user) {
        const email = account.email.trim();
        if (authMode === "login") {
          setStatus("Duke hyrë…");
          const { data, error: err } = await supabase.auth.signInWithPassword({ email, password: account.password });
          if (err || !data.user) {
            setError(isUnconfirmed(err) ? "Llogaria nuk është konfirmuar ende. Hap linkun që të dërguam me email." : "Email ose fjalëkalimi është i gabuar.");
            return;
          }
          user = data.user;
        } else if (createdAccount.current?.email === email) {
          pendingUserId = createdAccount.current.id;
        } else {
          setStatus("Duke krijuar llogarinë…");
          const { data, error: err } = await supabase.auth.signUp({
            email,
            password: account.password,
            options: { data: { emri: account.emri.trim(), mbiemri: "", telefoni: form.phone.trim() } },
          });
          if (isEmailSendError(err)) {
            // Emaili nuk niset dot tani: krijo llogarinë pa të, që njoftimi të mos humbasë
            const reg = await registerWithoutEmail(email, account.password, {
              emri: account.emri, mbiemri: "", telefoni: form.phone,
            });
            if (!reg.userId) {
              if (reg.exists) setAuthMode("login");
              setError(reg.error ?? "Regjistrimi dështoi.");
              return;
            }
            pendingUserId = reg.userId;
            setEmailDelayed(true);
          } else if (err || !data.user) {
            setError(authErrorText(err));
            return;
          } else if (data.user.identities && data.user.identities.length === 0) {
            setAuthMode("login");
            // Supabase kthen identities bosh kur emaili ekziston tashmë
            setError("Ky email ka tashmë llogari. Shkruaj fjalëkalimin dhe shtyp sërish Publiko.");
            return;
          } else if (data.session) user = data.user;
          else pendingUserId = data.user.id; // kërkohet konfirmim emaili
          if (pendingUserId) createdAccount.current = { email, id: pendingUserId };
        }
      }

      // 2. Ngarko fotot dhe ruaj mjetin
      setStatus(photos.length ? "Duke ngarkuar fotot…" : "Duke publikuar…");
      if (user) {
        const images = await uploadAsUser(supabase, user.id, photos);
        setStatus("Duke publikuar…");
        const { error: dbError } = await supabase.from("vehicles").insert([{ user_id: user.id, ...buildVehicle(images) }]);
        if (dbError) { setError("Gabim: " + dbError.message); return; }
        router.push("/profili/njoftimet");
        router.refresh();
        return;
      }

      if (pendingUserId) {
        const email = account.email.trim();
        const images: string[] = [];
        if (photos.length) {
          const prep = await prepareGuestUploads(pendingUserId, email, photos.map((p) => fileExt(p.file)));
          if (prep.error) { setError(prep.error); return; }
          await Promise.all(prep.uploads.map(async (u, i) => {
            const { error: upErr } = await supabase.storage
              .from("vehicle-images")
              .uploadToSignedUrl(u.path, u.token, photos[i].file);
            if (!upErr) images[i] = u.publicUrl;
          }));
        }
        setStatus("Duke publikuar…");
        const res = await insertGuestVehicle(pendingUserId, email, buildVehicle(images.filter(Boolean)));
        if (res.error) { setError(res.error); return; }
        setPendingEmail(email);
      }
    } catch {
      setError("Diçka shkoi keq. Provo përsëri.");
    } finally {
      setSaving(false);
      setStatus("");
    }
  }

  if (pendingEmail) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-10 shadow-sm text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Njoftimi u publikua!</h2>
        <p className="text-gray-500 text-sm">
          {emailDelayed ? (
            <>Llogaria për <strong>{pendingEmail}</strong> u krijua. Kur të hysh herën e parë, do të kërkojmë të konfirmosh emailin.</>
          ) : (
            <>Dërguam një link konfirmimi te <strong>{pendingEmail}</strong>.<br />
            Konfirmo emailin që të hysh në llogari dhe të editosh ose fshish njoftimin kur të duash.</>
          )}
        </p>
        {!emailDelayed && <p className="text-xs text-gray-400 mt-4">Nuk e gjen? Kontrollo edhe Spam/Junk.</p>}
        <Link href="/kerko" className="inline-block mt-6 text-sm text-green-600 font-semibold hover:underline">
          Shiko njoftimet →
        </Link>
      </div>
    );
  }

  return (
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>

        {/* Lloji i Mjetit */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-1">Lloji i Mjetit <span className="text-red-500">*</span></h2>
          <p className="text-xs text-gray-400 mb-4">Zgjidh një kategori para se të vazhdosh</p>
          <div className="grid grid-cols-3 gap-2">
            {vehicleCategories.map((label) => (
              <label key={label} className={`flex items-center gap-2 border rounded-xl px-3 py-2.5 cursor-pointer transition-colors ${form.category === label ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-green-300"}`}>
                <input type="radio" name="category" value={label} checked={form.category === label} onChange={onChange} className="accent-green-500" required />
                <span className="text-sm font-medium">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Informacioni Bazë */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-4">Informacioni Bazë</h2>
          <div className="grid grid-cols-2 gap-4">
            <BrandModelSelect
              brand={form.brand}
              model={form.model}
              onBrandChange={(v) => setForm((p) => ({ ...p, brand: v, model: "" }))}
              onModelChange={(v) => setForm((p) => ({ ...p, model: v }))}
              selectClass={selectClass}
              inputClass={inputClass}
              labelClass={labelClass}
            />
            <div>
              <label htmlFor="year" className={labelClass}>Viti *</label>
              <input id="year" name="year" type="number" value={form.year} onChange={onChange} placeholder="p.sh. 2020" min="1950" max="2027" className={inputClass} />
            </div>
            <div>
              <label htmlFor="km" className={labelClass}>Kilometrat</label>
              <input id="km" name="km" type="number" value={form.km} onChange={onChange} placeholder="p.sh. 85000" className={inputClass} />
            </div>
            <div>
              <label htmlFor="price" className={labelClass}>Çmimi (€) *</label>
              <input id="price" name="price" type="number" value={form.price} onChange={onChange} placeholder="p.sh. 18500" className={inputClass} />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>Nr. Telefoni *</label>
              <input id="phone" name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="069 XX XX XXX" className={inputClass} />
            </div>
            <div>
              <label htmlFor="color" className={labelClass}>Ngjyra</label>
              <select id="color" name="color" value={form.color} onChange={onChange} className={selectClass}>
                <option value="">Zgjidh ngjyrën</option>
                {["E zezë","E bardhë","E hirtë","Argjendtë","E kaltër","E kuqe","E gjelbër","E verdhë","Kafe","Portokalli","Bezhë","E artë"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="fuel" className={labelClass}>Karburanti</label>
              <select id="fuel" name="fuel" value={form.fuel} onChange={onChange} className={selectClass}>
                {["Naftë","Benzinë","Hibrid","Elektrik","Gas"].map((v) => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="transmission" className={labelClass}>Kambio</label>
              <select id="transmission" name="transmission" value={form.transmission} onChange={onChange} className={selectClass}>
                <option>Automatik</option>
                <option>Manual</option>
              </select>
            </div>
            <div>
              <label htmlFor="doors" className={labelClass}>Dyert</label>
              <select id="doors" name="doors" value={form.doors} onChange={onChange} className={selectClass}>
                <option value="">—</option>
                <option value="2">2 dyer</option>
                <option value="3">3 dyer</option>
                <option value="4">4 dyer</option>
                <option value="5">5 dyer</option>
              </select>
            </div>
            <div>
              <label htmlFor="city" className={labelClass}>Qyteti</label>
              <select id="city" name="city" value={form.city} onChange={onChange} className={selectClass}>
                <option value="">Zgjidh qytetin</option>
                {albanianCities.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="tire_condition" className={labelClass}>Gjendja e Gomave</label>
              <select id="tire_condition" name="tire_condition" value={form.tire_condition} onChange={onChange} className={selectClass}>
                <option value="">—</option>
                {tireOptions.map((v) => <option key={v} value={v}>{v}%</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label htmlFor="exchange" className={labelClass}>Mjeti Ndrrohet?</label>
              <select id="exchange" name="exchange" value={form.exchange} onChange={onChange} className={selectClass}>
                <option value="">Nuk Ndrrohet</option>
                <option value="apartament">Ndrrohet me Apartament</option>
                <option value="makine-madhe">Ndrrohet me Makinë të Madhe</option>
                <option value="tjeter">Ndrrohet me Tjetër</option>
              </select>
            </div>
          </div>
        </div>

        {/* Të dhëna teknike (opsionale) */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-4">Të Dhëna Teknike <span className="font-normal text-gray-400">(opsionale)</span></h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="hp" className={labelClass}>Fuqia (HP)</label>
              <input id="hp" name="hp" type="number" value={form.hp} onChange={onChange} placeholder="190" className={inputClass} />
            </div>
            <div>
              <label htmlFor="engine_cc" className={labelClass}>Motori (cc)</label>
              <input id="engine_cc" name="engine_cc" type="number" value={form.engine_cc} onChange={onChange} placeholder="1995" className={inputClass} />
            </div>
            <div>
              <label htmlFor="consumption" className={labelClass}>Konsumi (L/100)</label>
              <input id="consumption" name="consumption" type="number" step="0.1" value={form.consumption} onChange={onChange} placeholder="5.4" className={inputClass} />
            </div>
          </div>
        </div>

        {/* Foto */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-1">Foto <span className="font-normal text-gray-400">max {MAX_PHOTOS}</span></h2>
          <p className="text-xs text-gray-400 mb-4">PNG, JPG, WEBP — deri 5 MB secila</p>

          <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors border-gray-200 hover:border-green-400">
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleImageFiles}
              disabled={saving || photos.length >= MAX_PHOTOS}
            />
            <div className="text-3xl mb-2">📷</div>
            <p className="text-sm font-medium text-gray-600">Kliko për të shtuar foto</p>
            <p className="text-xs text-gray-400 mt-1">{photos.length}/{MAX_PHOTOS} foto</p>
          </label>

          {photos.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {photos.map((p, i) => (
                <div key={p.preview} className="relative">
                  <img src={p.preview} alt="" className="w-20 h-14 object-cover rounded-xl" />
                  <button type="button" onClick={() => removeImage(i)} className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Përshkrimi */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-4">Përshkrimi</h2>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={onChange}
            rows={4}
            placeholder="Shkruaj detaje shtesë për mjetin..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500 resize-none"
          />
        </div>

        {/* Llogaria — vetëm për vizitorët pa login */}
        {loggedIn === false && (
          <div className="bg-white border border-green-200 rounded-2xl p-5 shadow-sm">
            <h2 className="text-sm font-bold text-gray-900 mb-1">Të dhënat e tua <span className="text-red-500">*</span></h2>
            <p className="text-xs text-gray-400 mb-4">
              {authMode === "register"
                ? "Krijojmë një llogari me këtë email që të mund ta editosh ose fshish njoftimin më vonë."
                : "Hyr me llogarinë tënde dhe njoftimi do të shtohet aty."}
            </p>

            <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
              <button type="button" onClick={() => { setAuthMode("register"); setError(""); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${authMode === "register" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                Jam i ri
              </button>
              <button type="button" onClick={() => { setAuthMode("login"); setError(""); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${authMode === "login" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                Kam llogari
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {authMode === "register" && (
                <div className="col-span-2">
                  <label htmlFor="acc-emri" className={labelClass}>Emri</label>
                  <input id="acc-emri" type="text" value={account.emri} placeholder="Emri"
                    onChange={(e) => setAccount((a) => ({ ...a, emri: e.target.value }))} className={inputClass} />
                </div>
              )}
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="acc-email" className={labelClass}>Email *</label>
                <input id="acc-email" type="email" required autoComplete="email" value={account.email} placeholder="emri@email.com"
                  onChange={(e) => setAccount((a) => ({ ...a, email: e.target.value }))} className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="acc-password" className={labelClass}>Fjalëkalimi *</label>
                <input id="acc-password" type="password" required
                  minLength={authMode === "register" ? 8 : undefined}
                  autoComplete={authMode === "register" ? "new-password" : "current-password"}
                  value={account.password} placeholder={authMode === "register" ? "Minimum 8 karaktere" : "••••••••"}
                  onChange={(e) => setAccount((a) => ({ ...a, password: e.target.value }))} className={inputClass} />
              </div>
            </div>

            {authMode === "register" && (
              <div className="flex items-start gap-2 text-xs text-gray-500 mt-4">
                <input id="acc-terms" type="checkbox" required className="accent-green-500 mt-0.5" />
                <label htmlFor="acc-terms">
                  Pranoj <Link href="/kushtet" className="text-green-600 hover:underline">Kushtet</Link> dhe <Link href="/privatesia" className="text-green-600 hover:underline">Privatësinë</Link>
                </label>
              </div>
            )}
          </div>
        )}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
        )}

        <button
          type="submit"
          disabled={saving || loggedIn === null}
          className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors duration-200 text-base"
        >
          {saving ? (status || "Duke publikuar…") : "Publiko Njoftimin"}
        </button>
      </form>
  );
}
