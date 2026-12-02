import assert from "node:assert/strict";
import sharp from "sharp";

import { asUser, createMember, rejects, type TestContext, type Tests } from "./helpers";

export async function accessTests({ payload }: TestContext): Promise<Tests> {
  const a = await createMember(payload, "Anna");
  const b = await createMember(payload, "Bram");
  const instrument = await payload.create({ collection: "instruments", data: { name: "Gitaar" } });
  const region = await payload.create({ collection: "regions", data: { name: "Utrecht" } });
  const adByA = await payload.create({
    collection: "ads",
    data: {
      title: "Zoekt drummer",
      type: "zoekt-muzikant",
      instruments: [instrument.id],
      region: region.id,
      city: "Utrecht",
      description: "Wij zoeken een drummer voor een rockband.",
      author: a.profile.id,
    },
  });
  const png = await sharp({
    create: { width: 2, height: 2, channels: 3, background: "#fe6f61" },
  })
    .png()
    .toBuffer();
  const pngFile = { data: png, mimetype: "image/png", name: "a.png", size: png.length };

  return {
    "anonymous visitors cannot list users": async () => {
      const result = await payload
        .find({ collection: "users", overrideAccess: false })
        .catch(() => ({ docs: [] }));
      assert.equal(result.docs.length, 0);
    },

    "members only see their own user record": async () => {
      const result = await payload.find({ collection: "users", ...asUser(b.user) });
      assert.deepEqual(
        result.docs.map((u) => u.id),
        [b.user.id]
      );
    },

    "public profile reads do not expose the owner's email": async () => {
      const doc = await payload.findByID({
        collection: "profiles",
        id: a.profile.id,
        depth: 1,
        overrideAccess: false,
      });
      assert.ok(typeof doc.owner !== "object" || !doc.owner || !("email" in doc.owner));
    },

    "sign-up cannot grant admin or skip verification": async () => {
      const user = await payload.create({
        collection: "users",
        overrideAccess: false,
        disableVerificationEmail: true,
        data: {
          name: "Eve",
          email: "eve@example.test",
          password: "test-password-123",
          role: "admin",
          _verified: true,
        },
      });
      const stored = await payload.findByID({ collection: "users", id: user.id, showHiddenFields: true });
      assert.equal(stored.role, "member");
      assert.notEqual(stored._verified, true);
    },

    "members cannot point their account at someone else's profile": async () => {
      await payload.update({
        collection: "users",
        id: b.user.id,
        data: { profile: a.profile.id },
        ...asUser(b.user),
      });
      const stored = await payload.findByID({ collection: "users", id: b.user.id, depth: 0 });
      assert.equal(stored.profile, b.profile.id);
    },

    "members cannot create extra profiles": () =>
      rejects(
        payload.create({
          collection: "profiles",
          data: { name: "Extra", type: "individual" },
          ...asUser(b.user),
        }),
        "profile create should be rejected"
      ),

    "members cannot edit someone else's profile": () =>
      rejects(
        payload.update({
          collection: "profiles",
          id: a.profile.id,
          data: { name: "Hacked" },
          ...asUser(b.user),
        }),
        "profile update should be rejected"
      ),

    "members can edit their own profile but not grant themselves Pro": async () => {
      const updated = await payload.update({
        collection: "profiles",
        id: b.profile.id,
        data: { tagline: "Drummer", isPro: true },
        ...asUser(b.user),
      });
      assert.equal(updated.tagline, "Drummer");
      assert.equal(updated.isPro, false);
    },

    "members cannot edit or delete someone else's ad": async () => {
      await rejects(
        payload.update({ collection: "ads", id: adByA.id, data: { title: "Weg" }, ...asUser(b.user) }),
        "ad update should be rejected"
      );
      await rejects(
        payload.delete({ collection: "ads", id: adByA.id, ...asUser(b.user) }),
        "ad delete should be rejected"
      );
    },

    "ads are always posted as the member's own profile": async () => {
      const ad = await payload.create({
        collection: "ads",
        data: {
          title: "Biedt zich aan",
          type: "biedt-aan",
          instruments: [instrument.id],
          region: region.id,
          city: "Utrecht",
          description: "Ervaren drummer biedt zich aan.",
          author: a.profile.id,
        },
        ...asUser(b.user),
      });
      assert.equal(ad.author && typeof ad.author === "object" ? ad.author.id : ad.author, b.profile.id);
    },

    "ads with the same title get unique slugs": async () => {
      const make = () =>
        payload.create({
          collection: "ads",
          data: {
            title: "Bassist gezocht",
            type: "zoekt-muzikant",
            instruments: [instrument.id],
            region: region.id,
            city: "Utrecht",
            description: "Wij zoeken een bassist voor een coverband.",
            author: a.profile.id,
          },
        });
      const first = await make();
      const second = await make();
      assert.equal(first.slug, "bassist-gezocht");
      assert.match(second.slug ?? "", /^bassist-gezocht-[a-f0-9]{4}$/);
    },

    "follows are always created as the signed-in member": async () => {
      const follow = await payload.create({
        collection: "follows",
        data: { follower: a.user.id, following: a.profile.id },
        depth: 0,
        ...asUser(b.user),
      });
      assert.equal(follow.follower, b.user.id);
    },

    "the database rejects duplicate follows": () =>
      rejects(
        payload.db.collections.follows.create({ follower: b.user.id, following: a.profile.id }),
        "duplicate follow should violate the unique index"
      ),

    "messages are always sent as the signed-in member": async () => {
      const message = await payload.create({
        collection: "messages",
        data: { sender: a.user.id, recipient: a.profile.id, subject: "Hoi", body: "Zin in een jam?" },
        depth: 0,
        ...asUser(b.user),
      });
      assert.equal(message.sender, b.user.id);
    },

    "SVG uploads are rejected": () =>
      rejects(
        payload.create({
          collection: "media",
          data: { alt: "x" },
          file: {
            data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'),
            mimetype: "image/svg+xml",
            name: "x.svg",
            size: 80,
          },
          ...asUser(b.user),
        }),
        "svg upload should be rejected"
      ),

    "members cannot delete someone else's media": async () => {
      const media = await payload.create({
        collection: "media",
        data: { alt: "Anna" },
        file: pngFile,
        depth: 0,
        ...asUser(a.user),
      });
      assert.equal(media.owner, a.user.id);
      await rejects(
        payload.delete({ collection: "media", id: media.id, ...asUser(b.user) }),
        "media delete should be rejected"
      );
    },
  };
}
