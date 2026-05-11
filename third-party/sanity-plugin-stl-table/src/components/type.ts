import { PatchEvent } from "sanity";

export interface TableBlockValue {
  stlString?: string;
  stlParsed?: string; // JSON.stringify(SanityTable) — use JSON.parse() to consume
  caption?: string;
}

export interface TableInputProps {
  schemaType?: any;
  value?: TableBlockValue;
  onChange: (patch: PatchEvent) => void;
  members?: any[];
  renderField?: (member: any) => React.ReactNode;
  elementProps?: any;
  readOnly?: boolean;
  onFocus?: (path?: any) => void;
  onBlur?: (path?: any) => void;
}

export type ReactRenderer = {
  Table: React.ComponentType<any>;
};
