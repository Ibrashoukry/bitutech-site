import { defineConfig } from 'tinacms';

const ICON_OPTIONS = [
  { value: 'road', label: 'Road' },
  { value: 'drop', label: 'Drop / liquid' },
  { value: 'layers', label: 'Layers' },
  { value: 'factory', label: 'Factory' },
  { value: 'cube', label: 'Cube / package' },
  { value: 'truck', label: 'Truck' },
  { value: 'shield', label: 'Shield' },
  { value: 'cog', label: 'Cog / gear' },
  { value: 'globe', label: 'Globe' },
  { value: 'star', label: 'Star' },
  { value: 'award', label: 'Award' },
  { value: 'flag', label: 'Flag' },
];

// On disk we store the category as a slug (e.g. "paving-bitumen") for backward
// compatibility with the existing Astro pages. Tina's reference field works
// with full paths, so we transform on read/save.
const slugFromPath = (value?: string) => {
  if (!value) return '';
  const m = String(value).match(/([^/]+)\.json$/);
  return m ? m[1] : String(value);
};
const pathFromSlug = (value?: string) => {
  if (!value) return '';
  if (String(value).startsWith('src/content/')) return String(value);
  return `src/content/categories/${value}.json`;
};

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  'main';

export default defineConfig({
  branch,
  clientId: process.env.TINA_PUBLIC_CLIENT_ID || '',
  token: process.env.TINA_TOKEN || '',
  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      mediaRoot: 'images/uploads',
      publicFolder: 'public',
    },
  },
  schema: {
    collections: [
      // ─── Categories ────────────────────────────────────────────
      {
        name: 'category',
        label: 'Categories',
        path: 'src/content/categories',
        format: 'json',
        ui: {
          filename: {
            slugify: (values) =>
              (values?.title || '')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, ''),
          },
        },
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Name (EN)',
            required: true,
            isTitle: true,
            description:
              'Examples: Paving Bitumen, Modified Bitumen, Industrial / Waterproofing, Liquid Bitumen.',
          },
          { type: 'string', name: 'titleAr', label: 'Name (AR)', required: true },
          {
            type: 'string',
            name: 'icon',
            label: 'Icon',
            options: ICON_OPTIONS,
          },
          {
            type: 'number',
            name: 'order',
            label: 'Sort order',
            description: 'Lower numbers appear first.',
          },
        ],
      },

      // ─── Products ──────────────────────────────────────────────
      {
        name: 'product',
        label: 'Products',
        path: 'src/content/products',
        format: 'md',
        fields: [
          { type: 'string', name: 'title', label: 'Title (EN)', required: true, isTitle: true },
          {
            type: 'string',
            name: 'titleAr',
            label: 'Title (AR)',
            required: true,
            description:
              'For Bitu-Tech, product names stay in English even on the Arabic site — paste the same English title.',
          },
          {
            type: 'string',
            name: 'description',
            label: 'Short description (EN)',
            required: true,
            ui: { component: 'textarea' },
          },
          {
            type: 'string',
            name: 'descriptionAr',
            label: 'Short description (AR)',
            required: true,
            ui: { component: 'textarea' },
          },
          {
            type: 'reference',
            name: 'category',
            label: 'Category',
            collections: ['category'],
            description:
              'Pick from the existing Categories. To add a new one, go to the Categories collection in the sidebar first. Pick "(No category)" to hide this product from the public site without deleting it.',
            ui: {
              format: pathFromSlug,
              parse: slugFromPath,
            },
          },
          {
            type: 'image',
            name: 'image',
            label: 'Image',
            description: 'Optional. Uploads go to /images/uploads/.',
          },
          {
            type: 'string',
            name: 'pdfEn',
            label: 'Datasheet PDF (EN) — paste path',
            description:
              'Optional. Path to a PDF, e.g. /images/uploads/datasheet.pdf. PDF download shown on the English product page.',
          },
          {
            type: 'string',
            name: 'pdfAr',
            label: 'Datasheet PDF (AR) — paste path',
            description:
              'Optional. PDF download shown on the Arabic product page. If left blank, the Arabic page falls back to the English PDF.',
          },
          {
            type: 'number',
            name: 'order',
            label: 'Sort order',
            description: 'Lower numbers appear first within their category and on the homepage.',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Long description (Markdown, EN)',
            isBody: true,
          },
        ],
      },

      // ─── Projects ──────────────────────────────────────────────
      {
        name: 'project',
        label: 'Projects',
        path: 'src/content/projects',
        format: 'md',
        fields: [
          { type: 'string', name: 'title', label: 'Title (EN)', required: true, isTitle: true },
          { type: 'string', name: 'titleAr', label: 'Title (AR)', required: true },
          {
            type: 'string',
            name: 'client',
            label: 'Client',
            description: 'Optional — leave blank if confidential.',
          },
          { type: 'string', name: 'location', label: 'Location (EN)', required: true },
          { type: 'string', name: 'locationAr', label: 'Location (AR)', required: true },
          { type: 'number', name: 'year', label: 'Year', required: true },
          { type: 'image', name: 'image', label: 'Image' },
          { type: 'boolean', name: 'featured', label: 'Featured on homepage?' },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Project write-up (Markdown)',
            isBody: true,
          },
        ],
      },

      // ─── Pages: Contact Info ───────────────────────────────────
      {
        name: 'contact',
        label: 'Contact Info',
        path: 'src/content/pages',
        format: 'json',
        match: { include: 'contact' },
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => '/contact',
        },
        fields: [
          {
            type: 'string',
            name: 'phone',
            label: 'Phone number',
            description: 'Display format with dashes/spaces is fine (e.g. 0100-101-5365).',
          },
          { type: 'string', name: 'email', label: 'Email address' },
          {
            type: 'string',
            name: 'whatsappNumber',
            label: 'WhatsApp number (digits only, with country code)',
            description:
              'Digits only — no +, spaces, or dashes. Include the country code, e.g. 201001015365 for Egypt.',
          },
          {
            type: 'string',
            name: 'whatsappDisplay',
            label: 'WhatsApp display number',
            description:
              'Pretty-printed for the page (e.g. "+20 100 101 5365"). For display only.',
          },
          { type: 'string', name: 'address', label: 'Address (EN)' },
          { type: 'string', name: 'addressAr', label: 'Address (AR)' },
          {
            type: 'string',
            name: 'mapQuery',
            label: 'Map address / location',
            description:
              'Paste an address or place name. The contact page renders an embedded Google Map for this location. Leave blank to hide the map.',
          },
        ],
      },

      // ─── Pages: Footer ─────────────────────────────────────────
      {
        name: 'footer',
        label: 'Footer',
        path: 'src/content/pages',
        format: 'json',
        match: { include: 'footer' },
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          {
            type: 'string',
            name: 'tagline',
            label: 'Tagline (EN)',
            ui: { component: 'textarea' },
            description: 'Short paragraph next to the logo in the footer.',
          },
          {
            type: 'string',
            name: 'taglineAr',
            label: 'Tagline (AR)',
            ui: { component: 'textarea' },
          },
          {
            type: 'string',
            name: 'facebookUrl',
            label: 'Facebook URL',
            description:
              'Full link to your Facebook page. Leave blank to hide the Facebook icon.',
          },
          {
            type: 'string',
            name: 'instagramUrl',
            label: 'Instagram URL',
            description:
              'Full link to your Instagram profile. Leave blank to hide the Instagram icon.',
          },
          {
            type: 'string',
            name: 'linkedinUrl',
            label: 'LinkedIn URL',
            description: 'Full link to your LinkedIn page. Leave blank to hide the LinkedIn icon.',
          },
        ],
      },

      // ─── Pages: Home ───────────────────────────────────────────
      {
        name: 'home',
        label: 'Home Page',
        path: 'src/content/pages',
        format: 'json',
        match: { include: 'home' },
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => '/',
        },
        fields: [
          // Hero section
          { type: 'string', name: 'heroEyebrow', label: 'Hero — Eyebrow (EN)' },
          { type: 'string', name: 'heroEyebrowAr', label: 'Hero — Eyebrow (AR)' },
          { type: 'string', name: 'heroTitle', label: 'Hero — Title (EN)' },
          { type: 'string', name: 'heroTitleAr', label: 'Hero — Title (AR)' },
          { type: 'string', name: 'heroSubtitle', label: 'Hero — Subtitle (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'heroSubtitleAr', label: 'Hero — Subtitle (AR)', ui: { component: 'textarea' } },
          {
            type: 'image',
            name: 'heroImage',
            label: 'Hero — Background image',
            description: 'Optional. Leave blank to use the default hero photo at /images/hero-image.jpeg.',
          },

          // About snippet
          { type: 'string', name: 'snippetEyebrow', label: 'About snippet — Eyebrow (EN)' },
          { type: 'string', name: 'snippetEyebrowAr', label: 'About snippet — Eyebrow (AR)' },
          { type: 'string', name: 'snippetTitle', label: 'About snippet — Title (EN)' },
          { type: 'string', name: 'snippetTitleAr', label: 'About snippet — Title (AR)' },
          { type: 'string', name: 'snippetBody1', label: 'About snippet — First paragraph (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'snippetBody1Ar', label: 'About snippet — First paragraph (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'snippetBody2', label: 'About snippet — Second paragraph (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'snippetBody2Ar', label: 'About snippet — Second paragraph (AR)', ui: { component: 'textarea' } },
          { type: 'image', name: 'snippetImage', label: 'About snippet — Image' },
          { type: 'string', name: 'snippetVideoUrl', label: 'About snippet — YouTube video URL', description: 'Optional. If set, plays instead of the image.' },

          // Products section heading
          { type: 'string', name: 'productsEyebrow', label: 'Products section — Eyebrow (EN)' },
          { type: 'string', name: 'productsEyebrowAr', label: 'Products section — Eyebrow (AR)' },
          { type: 'string', name: 'productsTitle', label: 'Products section — Title (EN)' },
          { type: 'string', name: 'productsTitleAr', label: 'Products section — Title (AR)' },
          { type: 'string', name: 'productsLead', label: 'Products section — Lead text (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'productsLeadAr', label: 'Products section — Lead text (AR)', ui: { component: 'textarea' } },

          // Projects section heading
          { type: 'string', name: 'projectsEyebrow', label: 'Projects section — Eyebrow (EN)' },
          { type: 'string', name: 'projectsEyebrowAr', label: 'Projects section — Eyebrow (AR)' },
          { type: 'string', name: 'projectsTitle', label: 'Projects section — Title (EN)' },
          { type: 'string', name: 'projectsTitleAr', label: 'Projects section — Title (AR)' },
          { type: 'string', name: 'projectsLead', label: 'Projects section — Lead text (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'projectsLeadAr', label: 'Projects section — Lead text (AR)', ui: { component: 'textarea' } },
        ],
      },

      // ─── Pages: About ──────────────────────────────────────────
      {
        name: 'about',
        label: 'About Page',
        path: 'src/content/pages',
        format: 'json',
        match: { include: 'about' },
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => '/about',
        },
        fields: [
          // Story section
          { type: 'string', name: 'storyEyebrow', label: 'Story — Eyebrow (EN)' },
          { type: 'string', name: 'storyEyebrowAr', label: 'Story — Eyebrow (AR)' },
          { type: 'string', name: 'storyTitle', label: 'Story — Heading (EN)' },
          { type: 'string', name: 'storyTitleAr', label: 'Story — Heading (AR)' },
          { type: 'string', name: 'storyBody1', label: 'Story — Paragraph 1 (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyBody1Ar', label: 'Story — Paragraph 1 (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyBody2', label: 'Story — Paragraph 2 (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyBody2Ar', label: 'Story — Paragraph 2 (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyBody3', label: 'Story — Paragraph 3 (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyBody3Ar', label: 'Story — Paragraph 3 (AR)', ui: { component: 'textarea' } },
          { type: 'image', name: 'storyImage', label: 'Story — Image' },
          { type: 'string', name: 'storyVideoUrl', label: 'Story — YouTube video URL', description: 'Optional. If set, plays instead of the image.' },

          // Why Choose Us section
          { type: 'string', name: 'whyTitle', label: 'Why-Choose — Heading (EN)' },
          { type: 'string', name: 'whyTitleAr', label: 'Why-Choose — Heading (AR)' },
          { type: 'string', name: 'whyLead', label: 'Why-Choose — Lead text (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'whyLeadAr', label: 'Why-Choose — Lead text (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'whyVideoUrl', label: 'Why-Choose — Intro YouTube video URL', description: 'Optional. If set, an embedded video appears between the heading and the feature cards.' },

          // Feature cards list
          {
            type: 'object',
            list: true,
            name: 'features',
            label: 'Feature cards (Why-Choose grid)',
            ui: {
              itemProps: (item) => ({ label: item?.title || 'Feature' }),
              defaultItem: () => ({
                icon: 'shield',
                title: '',
                titleAr: '',
                body: '',
                bodyAr: '',
              }),
            },
            fields: [
              { type: 'string', name: 'icon', label: 'Icon', options: ICON_OPTIONS },
              { type: 'string', name: 'title', label: 'Title (EN)' },
              { type: 'string', name: 'titleAr', label: 'Title (AR)' },
              { type: 'string', name: 'body', label: 'Body (EN)', ui: { component: 'textarea' } },
              { type: 'string', name: 'bodyAr', label: 'Body (AR)', ui: { component: 'textarea' } },
            ],
          },
        ],
      },
    ],
  },
});
