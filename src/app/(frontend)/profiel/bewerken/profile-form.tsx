"use client";

import * as React from "react";
import { useActionState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  Check,
  User,
  Music2,
  FileText,
  Video,
  Camera,
} from "lucide-react";

import {
  updateProfileBasics,
  updateProfileMusic,
  updateProfileBio,
  updateProfileMedia,
  uploadProfilePhoto,
  type ProfileData,
  type ProfileFormState,
} from "@/lib/profile-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TaxonomyOption = { id: string; name: string };

interface ProfileFormProps {
  profile: ProfileData;
  taxonomies: {
    instruments: TaxonomyOption[];
    genres: TaxonomyOption[];
    skills: TaxonomyOption[];
    regions: TaxonomyOption[];
  };
}

const initial: ProfileFormState = { success: false };

type Section = "basis" | "muziek" | "bio" | "media";

const sections: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: "basis", label: "Basis", icon: User },
  { id: "muziek", label: "Muziek", icon: Music2 },
  { id: "bio", label: "Bio", icon: FileText },
  { id: "media", label: "Media", icon: Video },
];

export function ProfileForm({ profile, taxonomies }: ProfileFormProps) {
  const [active, setActive] = React.useState<Section>("basis");

  return (
    <div className="studio-home">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <Link
          href="/profiel"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-[var(--studio-muted)] hover:text-[var(--studio-fg)]"
        >
          <ArrowLeft className="size-3.5" />
          Terug naar profiel
        </Link>

        <h1 className="font-display text-2xl font-bold sm:text-3xl">
          Profiel bewerken
        </h1>
        <p className="mt-1 text-sm text-[var(--studio-muted)]">
          Pas je gegevens aan zodat andere muzikanten je beter kunnen vinden.
        </p>

        {/* Section nav */}
        <div className="mt-8 flex gap-1 overflow-x-auto rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-1">
          {sections.map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                active === s.id
                  ? "bg-primary text-primary-foreground"
                  : "text-[var(--studio-muted)] hover:text-[var(--studio-fg)]"
              }`}
            >
              <s.icon className="size-4" />
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {active === "basis" && (
            <BasicsForm profile={profile} regions={taxonomies.regions} />
          )}
          {active === "muziek" && (
            <MusicForm profile={profile} taxonomies={taxonomies} />
          )}
          {active === "bio" && <BioForm profile={profile} />}
          {active === "media" && (
            <div className="space-y-6">
              <PhotoUploadForm
                profile={profile}
                field="avatar"
                label="Profielfoto"
                shape="circle"
              />
              <PhotoUploadForm
                profile={profile}
                field="cover"
                label="Omslagfoto"
                shape="banner"
              />
              <MediaForm profile={profile} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BasicsForm({
  profile,
  regions,
}: {
  profile: ProfileData;
  regions: TaxonomyOption[];
}) {
  const [state, formAction, pending] = useActionState(
    updateProfileBasics,
    initial
  );

  // Use returned values from failed submission, or fall back to profile data
  const v = state.values;
  const regionId = v?.region
    ? v.region
    : typeof profile.region === "string"
      ? profile.region
      : profile.region?.id ?? "";

  return (
    <form action={formAction} className="space-y-6">
      <FormStatus state={state} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Naam / bandnaam</Label>
          <Input
            id="name"
            name="name"
            defaultValue={v?.name ?? profile.name}
            required
            className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
          />
          {state.fieldErrors?.name && (
            <p className="text-xs text-destructive">{state.fieldErrors.name}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">Type</Label>
          <Select name="type" defaultValue={v?.type ?? profile.type} required>
            <SelectTrigger
              id="type"
              className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="individual">Individuele muzikant</SelectItem>
              <SelectItem value="band">Band / groep</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tagline">Korte pitch</Label>
        <Input
          id="tagline"
          name="tagline"
          defaultValue={v?.tagline ?? profile.tagline ?? ""}
          placeholder="Bijv. Gitarist op zoek naar een drummer"
          maxLength={150}
          className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="city">Plaats</Label>
          <Input
            id="city"
            name="city"
            defaultValue={v?.city ?? profile.city ?? ""}
            required
            className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
          />
          {state.fieldErrors?.city && (
            <p className="text-xs text-destructive">{state.fieldErrors.city}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="region">Regio</Label>
          <Select name="region" defaultValue={regionId}>
            <SelectTrigger
              id="region"
              className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            >
              <SelectValue placeholder="Kies regio" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((r) => (
                <SelectItem key={r.id} value={r.id}>
                  {r.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="country">Land</Label>
          <Select name="country" defaultValue={v?.country ?? profile.country ?? "NL"}>
            <SelectTrigger
              id="country"
              className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="NL">Nederland</SelectItem>
              <SelectItem value="BE">België</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="gender">Geslacht</Label>
          <Select name="gender" defaultValue={v?.gender ?? profile.gender ?? ""}>
            <SelectTrigger
              id="gender"
              className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            >
              <SelectValue placeholder="Optioneel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="man">Man</SelectItem>
              <SelectItem value="vrouw">Vrouw</SelectItem>
              <SelectItem value="anders">Anders</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="experienceYears">Jaren ervaring</Label>
          <Input
            id="experienceYears"
            name="experienceYears"
            type="number"
            min={0}
            max={80}
            defaultValue={v?.experienceYears ?? profile.experienceYears ?? ""}
            className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="available"
          name="available"
          defaultChecked={v ? v.available === "on" : (profile.available ?? true)}
          className="size-4 rounded border-[var(--studio-border-strong)]"
        />
        <Label htmlFor="available" className="cursor-pointer">
          Ik ben beschikbaar voor samenwerking
        </Label>
      </div>

      <SubmitButton pending={pending} />
    </form>
  );
}

function MusicForm({
  profile,
  taxonomies,
}: {
  profile: ProfileData;
  taxonomies: ProfileFormProps["taxonomies"];
}) {
  const [state, formAction, pending] = useActionState(
    updateProfileMusic,
    initial
  );

  const selectedInstruments = (profile.instruments ?? []).map((i) =>
    typeof i === "string" ? i : i.id
  );
  const selectedGenres = (profile.genres ?? []).map((g) =>
    typeof g === "string" ? g : g.id
  );
  const selectedSkills = (profile.skills ?? []).map((s) =>
    typeof s === "string" ? s : s.id
  );
  const influencesStr = (profile.influences ?? [])
    .map((i) => i.value)
    .join(", ");

  return (
    <form action={formAction} className="space-y-6">
      <FormStatus state={state} />

      <div className="space-y-2">
        <Label>Instrumenten</Label>
        <MultiCheckbox
          name="instruments"
          options={taxonomies.instruments}
          selected={selectedInstruments}
        />
      </div>

      <div className="space-y-2">
        <Label>Genres</Label>
        <MultiCheckbox
          name="genres"
          options={taxonomies.genres}
          selected={selectedGenres}
        />
      </div>

      <div className="space-y-2">
        <Label>Vaardigheden</Label>
        <MultiCheckbox
          name="skills"
          options={taxonomies.skills}
          selected={selectedSkills}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="lookingFor">Op zoek naar</Label>
        <textarea
          id="lookingFor"
          name="lookingFor"
          defaultValue={profile.lookingFor ?? ""}
          placeholder="Beschrijf wat voor muzikanten of samenwerking je zoekt..."
          rows={3}
          maxLength={500}
          className="w-full resize-none rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-[var(--studio-input-placeholder)] focus:border-primary"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="influences">Invloeden</Label>
        <Input
          id="influences"
          name="influences"
          defaultValue={influencesStr}
          placeholder="Bijv. John Mayer, Radiohead, Snarky Puppy"
          className="h-11 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
        />
        <p className="text-xs text-[var(--studio-muted)]">
          Scheidt namen met een komma.
        </p>
      </div>

      <SubmitButton pending={pending} />
    </form>
  );
}

function BioForm({ profile }: { profile: ProfileData }) {
  const [state, formAction, pending] = useActionState(
    updateProfileBio,
    initial
  );

  const bioText =
    typeof profile.bio === "string"
      ? profile.bio
      : profile.bio
        ? JSON.stringify(profile.bio)
        : "";

  return (
    <form action={formAction} className="space-y-6">
      <FormStatus state={state} />

      <div className="space-y-2">
        <Label htmlFor="bio">Biografie</Label>
        <textarea
          id="bio"
          name="bio"
          defaultValue={bioText}
          placeholder="Vertel iets over jezelf, je muzikale achtergrond en je ambities..."
          rows={8}
          maxLength={5000}
          className="w-full resize-y rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-glass)] px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-[var(--studio-input-placeholder)] focus:border-primary"
        />
        <p className="text-xs text-[var(--studio-muted)]">Max 5000 tekens.</p>
      </div>

      <SubmitButton pending={pending} />
    </form>
  );
}

function PhotoUploadForm({
  profile,
  field,
  label,
  shape,
}: {
  profile: ProfileData;
  field: "avatar" | "cover";
  label: string;
  shape: "circle" | "banner";
}) {
  const [state, formAction, pending] = useActionState(uploadProfilePhoto, {
    success: false,
  });
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(
    field === "avatar"
      ? typeof profile.avatar === "object"
        ? profile.avatar?.url ?? null
        : null
      : typeof profile.cover === "object"
        ? profile.cover?.url ?? null
        : null
  );
  const [sizeError, setSizeError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setSizeError(null);
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setSizeError("Bestand mag niet groter zijn dan 5 MB.");
      e.target.value = "";
      return;
    }
    setPreviewUrl(URL.createObjectURL(file));
    formRef.current?.requestSubmit();
  }

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <form ref={formRef} action={formAction} className="flex items-center gap-4">
        <input type="hidden" name="field" value={field} />
        <input
          ref={inputRef}
          type="file"
          name="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={handleFileChange}
        />
        {shape === "circle" ? (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="group relative size-20 shrink-0 overflow-hidden rounded-full border-2 border-[var(--studio-border-strong)] bg-[var(--studio-glass)] transition-opacity hover:opacity-80"
          >
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt={profile.name} className="size-full object-cover" />
            ) : (
              <span className="flex size-full items-center justify-center text-lg font-bold text-[var(--studio-muted)]">
                {initials}
              </span>
            )}
            <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <Camera className="size-5 text-white" />
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="group relative h-20 w-full overflow-hidden rounded-lg border-2 border-dashed border-[var(--studio-border-strong)] bg-[var(--studio-glass)] transition-opacity hover:opacity-80"
          >
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt="Cover" className="size-full object-cover" />
            ) : (
              <span className="flex size-full items-center justify-center gap-2 text-sm text-[var(--studio-muted)]">
                <Camera className="size-4" /> Omslagfoto uploaden
              </span>
            )}
            <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <Camera className="size-5 text-white" />
            </span>
          </button>
        )}
        <div className="flex-1 text-sm">
          {pending && (
            <span className="flex items-center gap-1.5 text-[var(--studio-muted)]">
              <Loader2 className="size-3.5 animate-spin" /> Uploaden...
            </span>
          )}
          {!pending && state.success && (
            <span className="flex items-center gap-1.5 text-emerald-600">
              <Check className="size-3.5" /> Opgeslagen
            </span>
          )}
          {!pending && (sizeError || state.error) && (
            <span className="text-destructive">{sizeError ?? state.error}</span>
          )}
          {!pending && !state.success && !sizeError && !state.error && (
            <span className="text-[var(--studio-muted)]">
              Klik op de foto om te wijzigen · Max 5 MB · JPG, PNG of WebP
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

function MediaForm({ profile }: { profile: ProfileData }) {
  const [state, formAction, pending] = useActionState(
    updateProfileMedia,
    initial
  );

  const keyRef = React.useRef(0);
  const [videos, setVideos] = React.useState(
    (profile.videos ?? []).map((v) => ({ ...v, _key: ++keyRef.current }))
  );
  const [socials, setSocials] = React.useState(
    (profile.socials ?? []).map((s) => ({ ...s, _key: ++keyRef.current }))
  );

  return (
    <form action={formAction} className="space-y-6">
      <FormStatus state={state} />

      <input
        type="hidden"
        name="videos"
        value={JSON.stringify(videos.map(({ _key, ...v }) => v))}
      />
      <input
        type="hidden"
        name="socials"
        value={JSON.stringify(socials.map(({ _key, ...s }) => s))}
      />

      {/* YouTube videos */}
      <div className="space-y-3">
        <Label>YouTube video&apos;s</Label>
        {videos.map((v, idx) => (
          <div key={v._key} className="flex gap-2">
            <Input
              value={v.title}
              onChange={(e) => {
                const next = [...videos];
                next[idx] = { ...next[idx], title: e.target.value };
                setVideos(next);
              }}
              placeholder="Titel"
              className="h-10 flex-1 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            />
            <Input
              value={v.youtubeId}
              onChange={(e) => {
                const next = [...videos];
                next[idx] = { ...next[idx], youtubeId: e.target.value };
                setVideos(next);
              }}
              placeholder="YouTube ID (bijv. dQw4w9WgXcQ)"
              className="h-10 flex-1 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setVideos(videos.filter((_, i) => i !== idx))}
              className="h-10 border-[var(--studio-outline-btn)]"
            >
              ×
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            setVideos([
              ...videos,
              { title: "", youtubeId: "", _key: ++keyRef.current },
            ])
          }
          className="border-[var(--studio-outline-btn)]"
        >
          + Video toevoegen
        </Button>
      </div>

      {/* Social links */}
      <div className="space-y-3">
        <Label>Social media links</Label>
        {socials.map((s, idx) => (
          <div key={s._key} className="flex gap-2">
            <Input
              value={s.label}
              onChange={(e) => {
                const next = [...socials];
                next[idx] = { ...next[idx], label: e.target.value };
                setSocials(next);
              }}
              placeholder="Label (bijv. Instagram)"
              className="h-10 w-40 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            />
            <Input
              value={s.href}
              onChange={(e) => {
                const next = [...socials];
                next[idx] = { ...next[idx], href: e.target.value };
                setSocials(next);
              }}
              placeholder="https://..."
              className="h-10 flex-1 border-[var(--studio-border-strong)] bg-[var(--studio-glass)]"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSocials(socials.filter((_, i) => i !== idx))}
              className="h-10 border-[var(--studio-outline-btn)]"
            >
              ×
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            setSocials([
              ...socials,
              { label: "", href: "", _key: ++keyRef.current },
            ])
          }
          className="border-[var(--studio-outline-btn)]"
        >
          + Link toevoegen
        </Button>
      </div>

      <SubmitButton pending={pending} />
    </form>
  );
}

function MultiCheckbox({
  name,
  options,
  selected,
}: {
  name: string;
  options: TaxonomyOption[];
  selected: string[];
}) {
  const [checked, setChecked] = React.useState<Set<string>>(
    new Set(selected)
  );

  function toggle(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <label
          key={opt.id}
          className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors ${
            checked.has(opt.id)
              ? "border-primary bg-primary/10 text-primary"
              : "border-[var(--studio-border-strong)] text-[var(--studio-subtle)] hover:border-primary/40"
          }`}
        >
          <input
            type="checkbox"
            name={name}
            value={opt.id}
            checked={checked.has(opt.id)}
            onChange={() => toggle(opt.id)}
            className="sr-only"
          />
          {opt.name}
        </label>
      ))}
    </div>
  );
}

function FormStatus({ state }: { state: ProfileFormState }) {
  if (state.success) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400">
        <Check className="size-4" />
        Wijzigingen opgeslagen!
      </div>
    );
  }
  if (state.error) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
        {state.error}
      </div>
    );
  }
  return null;
}

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <div className="flex justify-end pt-2">
      <Button type="submit" disabled={pending}>
        {pending && <Loader2 className="size-4 animate-spin" />}
        Opslaan
      </Button>
    </div>
  );
}
