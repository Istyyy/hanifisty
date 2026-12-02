export type Locale = "id" | "en";

export interface Dictionary {
  meta: {
    titleTemplate: string;
    defaultTitle: string;
    description: string;
  };
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
  };
  hero: {
    badge: string;
    greeting: string;
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaContact: string;
    avatarAlt: string;
  };
  aboutSection: {
    eyebrow: string;
    title: string;
    readMore: string;
  };
  skillsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    featuredBadge: string;
  };
  ctaSection: {
    title: string;
    description: string;
    button: string;
  };
  githubWidget: {
    title: string;
    repos: string;
    followers: string;
    stars: string;
    viewProfile: string;
  };
  projectsPage: {
    title: string;
    description: string;
    searchPlaceholder: string;
    allTech: string;
    emptyState: string;
    noProjectsTitle: string;
    noProjectsDescription: string;
    resetFilter: string;
    showingCount: string;
  };
  projectDetail: {
    backToProjects: string;
    roleLabel: string;
    yearLabel: string;
    stackLabel: string;
    liveDemo: string;
    sourceCode: string;
    galleryTitle: string;
    previousProject: string;
    nextProject: string;
  };
  aboutPage: {
    title: string;
    subtitle: string;
    locationLabel: string;
    focusLabel: string;
    experienceTitle: string;
    skillsTitle: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submitting: string;
    successMessage: string;
    errorFallback: string;
    directTitle: string;
    directDescription: string;
    socialsTitle: string;
    socialsSoon: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
    viewProjects: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}
