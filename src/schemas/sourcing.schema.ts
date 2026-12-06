// coding-standard: maintained
import { uploadedFile } from "@/schemas/fields.schema";

/** Files the image search and the file search take. The header search panels and their pages share them. */
// Windows reports a .csv file as application/vnd.ms-excel when Excel is installed.
export const uploadSearchKinds = {
  image: {
    file: uploadedFile(["image/jpeg", "image/png", "image/webp"], "Choose a JPG, PNG or WebP image."),
    accept: ".jpg,.jpeg,.png,.webp",
    label: "Product photo",
    description: "JPG, PNG or WebP, up to 5 MB",
  },
  document: {
    file: uploadedFile(
      [
        "application/pdf",
        "text/csv",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ],
      "Choose a PDF, CSV or Excel file.",
    ),
    accept: ".pdf,.csv,.xls,.xlsx",
    label: "Product list or specification",
    description: "PDF, CSV or Excel, up to 5 MB",
  },
};
