import { site } from "@/config/site";

export const images = {
  portrait: {
    src: "/images/oliwia-specjalska.jpg",
    alt: `${site.lawyerName}, ${site.role.toLowerCase()}.`,
    name: site.lawyerName,
    role: site.role,
  },
} as const;
