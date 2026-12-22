import { defineConfig } from 'tinacms';

const ICON_OPTIONS = [
  { value: 'barrel', label: 'Barrel' },
  { value: 'shovel', label: 'Shovel' },
  { value: 'road', label: 'Road' },
  { value: 'grid', label: 'Grid' },
  { value: 'truck', label: 'Truck' },
  { value: 'modifier', label: 'Modifier (flask)' },
  { value: 'concrete', label: 'Concrete mixer' },
  { value: 'safety', label: 'Safety (hard hat)' },
  { value: 'umbrella', label: 'Umbrella' },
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
      // ─── Pages: Home ───────────────────────────────────────────
      {
        name: 'home',
        label: 'Home Page',
        path: 'src/content/pages',
        format: 'json',
        match: { include: 'home' },
        ui: {
          allowedActions: { create: false, delete: false },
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

          // Services section heading
          { type: 'string', name: 'projectsEyebrow', label: 'Services section — Eyebrow (EN)' },
          { type: 'string', name: 'projectsEyebrowAr', label: 'Services section — Eyebrow (AR)' },
          { type: 'string', name: 'projectsTitle', label: 'Services section — Title (EN)' },
          { type: 'string', name: 'projectsTitleAr', label: 'Services section — Title (AR)' },
          { type: 'string', name: 'projectsLead', label: 'Services section — Lead text (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'projectsLeadAr', label: 'Services section — Lead text (AR)', ui: { component: 'textarea' } },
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
        },
        fields: [
          { type: 'string', name: 'heading', label: 'Page heading (EN)' },
          { type: 'string', name: 'headingAr', label: 'Page heading (AR)' },
          { type: 'string', name: 'lead', label: 'Intro line (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'leadAr', label: 'Intro line (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'whoTitle', label: 'Who we are — Heading (EN)' },
          { type: 'string', name: 'whoTitleAr', label: 'Who we are — Heading (AR)' },
          { type: 'string', name: 'whoBody1', label: 'Who we are — Paragraph 1 (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'whoBody1Ar', label: 'Who we are — Paragraph 1 (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'whoBody2', label: 'Who we are — Paragraph 2 (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'whoBody2Ar', label: 'Who we are — Paragraph 2 (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyTitle', label: 'Story — Heading (EN)' },
          { type: 'string', name: 'storyTitleAr', label: 'Story — Heading (AR)' },
          { type: 'string', name: 'storyBody1', label: 'Story — Paragraph 1 (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyBody1Ar', label: 'Story — Paragraph 1 (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyBody2', label: 'Story — Paragraph 2 (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'storyBody2Ar', label: 'Story — Paragraph 2 (AR)', ui: { component: 'textarea' } },
          { type: 'image', name: 'storyImage', label: 'Story — Image' },
          { type: 'string', name: 'storyVideoUrl', label: 'Story — YouTube video URL', description: 'Optional. If set, plays instead of the image.' },
          { type: 'string', name: 'whatTitle', label: 'What we do — Heading (EN)' },
          { type: 'string', name: 'whatTitleAr', label: 'What we do — Heading (AR)' },
          {
            type: 'object',
            list: true,
            name: 'whatItems',
            label: 'What we do — Items',
            ui: { itemProps: (item) => ({ label: item?.title || 'Item' }) },
            fields: [
              { type: 'string', name: 'title', label: 'Title (EN)' },
              { type: 'string', name: 'titleAr', label: 'Title (AR)' },
              { type: 'string', name: 'body', label: 'Body (EN)', ui: { component: 'textarea' } },
              { type: 'string', name: 'bodyAr', label: 'Body (AR)', ui: { component: 'textarea' } },
            ],
          },
          { type: 'string', name: 'missionTitle', label: 'Mission — Heading (EN)' },
          { type: 'string', name: 'missionTitleAr', label: 'Mission — Heading (AR)' },
          { type: 'string', name: 'missionBody', label: 'Mission — Text (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'missionBodyAr', label: 'Mission — Text (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'visionTitle', label: 'Vision — Heading (EN)' },
          { type: 'string', name: 'visionTitleAr', label: 'Vision — Heading (AR)' },
          { type: 'string', name: 'visionBody', label: 'Vision — Text (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'visionBodyAr', label: 'Vision — Text (AR)', ui: { component: 'textarea' } },
          { type: 'string', name: 'whyTitle', label: 'Why-Choose — Heading (EN)' },
          { type: 'string', name: 'whyTitleAr', label: 'Why-Choose — Heading (AR)' },
          { type: 'string', name: 'whyVideoUrl', label: 'Why-Choose — Intro YouTube video URL', description: 'Optional. If set, an embedded video appears between the heading and the feature cards.' },
          { type: 'string', name: 'closingTitle', label: 'Closing section — Heading (EN)' },
          { type: 'string', name: 'closingTitleAr', label: 'Closing section — Heading (AR)' },
          { type: 'string', name: 'closingBody', label: 'Closing section — Text (EN)', ui: { component: 'textarea' } },
          { type: 'string', name: 'closingBodyAr', label: 'Closing section — Text (AR)', ui: { component: 'textarea' } },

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
            type: 'image',
            name: 'pdfEn',
            label: 'Datasheet PDF (EN)',
            description:
              'Optional. Upload a PDF — it will be linked from the English product page.',
          },
          {
            type: 'image',
            name: 'pdfAr',
            label: 'Datasheet PDF (AR)',
            description:
              'Optional. Upload a PDF for the Arabic product page. If left blank, the Arabic page falls back to the English PDF.',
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
          {
            type: 'rich-text',
            name: 'bodyAr',
            label: 'Long description (AR)',
            parser: { type: 'markdown' },
            description:
              'Optional. Same toolbar as the English long description (bold, headings, lists, etc.). If left blank, the Arabic page falls back to the English long description.',
          },
        ],
      },

      // ─── Services ──────────────────────────────────────────────
      {
        name: 'project',
        label: 'Services',
        path: 'src/content/projects',
        format: 'md',
        fields: [
          { type: 'string', name: 'title', label: 'Title (EN)', required: true, isTitle: true },
          { type: 'string', name: 'titleAr', label: 'Title (AR)', required: true },
          {
            type: 'image',
            name: 'image',
            label: 'Main image',
            description: 'Shown at the top of the service page and on the service card. Uploads go to /images/uploads/.',
          },
          {
            type: 'image',
            name: 'gallery',
            label: 'Photo gallery',
            list: true,
            description:
              'Add as many photos as you like of this service being carried out. They appear in a grid on the service page. Click "Add" to upload another photo, and drag to reorder.',
          },
          {
            type: 'image',
            name: 'pdfEn',
            label: 'Datasheet PDF (EN)',
            description: 'Optional. Upload a PDF — it will be linked from the English service page.',
          },
          {
            type: 'image',
            name: 'pdfAr',
            label: 'Datasheet PDF (AR)',
            description:
              'Optional. Upload a PDF for the Arabic service page. If left blank, the Arabic page falls back to the English PDF.',
          },
          { type: 'boolean', name: 'featured', label: 'Featured on homepage?' },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Service write-up (EN)',
            isBody: true,
          },
          {
            type: 'rich-text',
            name: 'bodyAr',
            label: 'Service write-up (AR)',
            parser: { type: 'markdown' },
            description:
              'Optional. Same toolbar as the English write-up (bold, headings, lists, etc.). If left blank, the Arabic page falls back to the English write-up.',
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
        },
        fields: [
          {
            type: 'string',
            name: 'phone',
            label: 'Phone number',
            description: 'Display format with dashes/spaces is fine (e.g. +20 100 101 5365).',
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
          { type: 'string', name: 'hours', label: 'Working hours (EN)', description: 'Leave blank to hide.' },
          { type: 'string', name: 'hoursAr', label: 'Working hours (AR)' },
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
          { type: 'string', name: 'brandLine', label: 'Brand / company line (EN)' },
          { type: 'string', name: 'brandLineAr', label: 'Brand / company line (AR)' },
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
    ],
  },
});
