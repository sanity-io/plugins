import TableInput from "../components/TableInput";
import { TablePreview } from "../components/TablePreview";

export default {
  name: "stlTableBlock",
  title: "Structured Table Block",
  type: "object",
  icon: () => "📊",
  fields: [
    {
      title: "Table Data (STL Format)",
      name: "stlString",
      type: "string",
      description: "Enter your Structured Table Language (STL) here.",
    },
    {
      name: "stlParsed",
      title: "Parsed Table Data",
      type: "text",
      hidden: true,
      readOnly: true,
      description: "Auto-generated JSON string from stlString. JSON.parse() to get SanityTable. Used for faster rendering without re-parsing.",
    },
    {
      name: "caption",
      title: "Table Caption",
      type: "string",
    },
  ],
  components: {
    input: TableInput,
    preview: TablePreview,
  },
  preview: {
    select: {
      title: "caption",
      subtitle: "stlString",
    },
  },
};
