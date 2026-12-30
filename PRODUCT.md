# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Thai-speaking customers of Hearing Gadget, a hearing-aid shop in Bangkok. Two audiences, in this priority order:

1. **New customers choosing a first hearing aid (primary).** Often an older person with hearing loss, or an adult child buying for a parent. They are unsure what to buy, worried about cheap "amplifier" devices sold online, and need to trust the seller before spending money.
2. **Existing hearing-aid users (secondary).** They come back for consumables and care: batteries, tubes, ear tips, drying kits, cleaning kits, spare parts, and repairs.

## Product Purpose

A renovation of the company's existing online store at http://www.hearinggadget.com/ (an LnwShop store open since July 2017). The renovated site replaces it with a React + Supabase website and admin dashboard, so the shop owns its catalogue, content and SEO.

Success: new customers understand why a real self-adjustable hearing aid beats a generic online amplifier, trust the shop, and contact or buy; existing users quickly find the accessory or repair service they need; the site ranks in Thai search for hearing-aid topics.

## Positioning

- Sells **Signia Fast, Fun and Run**: hearing aids with gain per frequency preset from real audiogram data, which the user can choose and adjust themselves. The contrast is with generic online "hearing aids" that amplify every frequency equally, including noise.
- Signia is the former Siemens hearing-aid brand (100+ years, sold in 120+ countries), now part of one of the world's three largest hearing-aid makers (merged with WIDEX).
- Products are **approved for import as medical devices by the Thai FDA (อย.)**.
- A **real shop** customers can visit: 48/175 Soi Nawamin 143, Nawamin Rd, Nuanchan, Bueng Kum, Bangkok 10230, by appointment.
- **Repairs** for hearing aids, including body-worn (box) aids from Siemens, Rexton and Akera, plus repair of audiology tools (penlights, otoscopes, headphones, response switches, bone vibrators).
- Retail **and wholesale** of imported accessories.

## Operating Context

- Customers often call or message on LINE before buying, and are encouraged to book a visit in advance.
- At the shop, customers can try hearing aids ("ทดลองฟังเสียงที่ร้าน", the old store's wording) and get advice from the owner (a specialist technician).
- Today purchases happen **off-site**: Shopee (shopee.co.th/charoensi), Lazada (lazada.co.th/shop/hearing-gadget), LINE and phone. **On-site checkout is planned for a later version**, not V1.
- The shop owner manages products, categories and company settings through the admin dashboard.

## Capabilities and Constraints

- Public site: Home, Products (with categories and filters), Product detail, About, Contact (contact form via EmailJS).
- Admin: Dashboard, Products, Categories, Settings (company, contact, social).
- Catalogue scope: **everything**. Hearing aids (BTE, body-worn, ITE/ITC/CIC), all accessories (batteries, speaker wires, receivers, tubes, ear tips, drying, cleaning, convenience items, spare parts), testing tools, and repair services.
- Stack: React 19, React Router v7, Tailwind CSS v4, Supabase. Fonts: Noto Sans Thai Looped (body), Noto Sans Thai variable (headings).
- SEO matters: the old domain has years of history, so public pages should be indexable, and old URLs need 301 redirects at launch.
- Opening hours: **Monday–Saturday, 9:00–16:30** (confirmed). The Contact page currently says Mon–Fri and must be corrected.

## Brand Commitments

- Name: **Hearing Gadget**. Thai-first copy; English for brand and model names.
- Brands carried: Signia (primary), Akera; repair brands include Siemens and Rexton.
- Professional advice disclaimer from the old store must stay: hearing aids should be fitted with advice from a doctor or audiologist.
- **Visual preference (updated 2026-12-27):** the blue refinement still read as generic, so Home was redesigned in the **dear.co.th theme**: white ground, clinic blue `#1c75bc` headings and buttons, green `#7ebf42` accent (matches the Hearing Gadget ear logo; icons and marks only, never text), grey body text, pill buttons, soft white cards, centred titles with a short green rule, real product photos from the old LnwShop store. Take the theme only, never dear's photos, logo, copy or claims.

## Evidence on Hand

- Images: `src/assets/hero_banner.png`, `src/assets/herosignia.png`, `src/assets/signia.png`, `src/assets/Product-Banner.jpg`, marketplace logos (Shopee, Lazada, LINE).
- Copy carried over from the old store: the "problems with generic online hearing aids" explanation, Signia background, Thai FDA approval.
- Old-store educational articles worth migrating: BTE hearing-aid types, noise that causes hearing loss, Zinc-Air hearing-aid batteries, and a self-hearing-test app recommendation.
- **Absent, do not fabricate:** customer testimonials, review scores, sales numbers, prices beyond what the admin enters, years-in-business claims beyond "online store since 2017".

## Product Principles

1. **Trust before selling.** Show real, verifiable proof (Thai FDA approval, Signia heritage, a real shop address, repairs) before asking anyone to buy.
2. **Honest expertise.** The owner is a specialist hearing-aid technician with **18 years** of experience in the hearing-aid industry; show as "กว่า 10 ปี" (corrected 2026-12-27). He is **not a certified audiologist**: never claim an audiologist, doctor or medical diagnosis, and keep the advice-from-a-doctor-or-audiologist disclaimer. Confirmed true (2026-12-27): Signia "world first" user self-adjustment, repair warranty. Removed as unverified: "free repair inspection", "Signia Run water resistant", "hearing assessment", "test your hearing aid at the shop", "genuine parts (อะไหล่แท้)" (2026-12-27). **Source rule:** proof claims must be on hearinggadget.com; owner-confirmed exceptions kept: 10+ years, repair warranty, after-sales service, hours 9:00–16:30, Shopee/Lazada shops. Owner-confirmed (2026-12-30): 1-year warranty (รับประกัน 1 ปี); listed prices are per one ear (ต่อ 1 ข้าง), not per pair; hours 9:00–16:30 as on the site. Write for older readers in plain Thai: no เกน or Audiogram on customer pages.
3. **Explain, don't hype.** Older customers and worried family members need clear Thai explanations of why this product is different, not marketing slogans.
4. **Two doors.** New customers learn and decide; returning users jump straight to accessories and repairs. Both paths stay one step from the home page.
5. **Contact is part of buying.** Phone, LINE and marketplace links are primary actions until on-site checkout exists.

## Accessibility & Inclusion

Many readers are older adults with hearing loss, often reading on phones: comfortable body text sizes, strong contrast, large tap targets, and looped Thai for long reading. Do not rely on audio or video sound to carry information.
