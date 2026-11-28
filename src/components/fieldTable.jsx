import { Fragment } from "react";
import MdxStringWrapper from "./mdxStringWrapper";

/**
 * @typedef FieldInfo
 * @property {string} type The type of the field. Supports MDX
 * @property {string} description The description for the field. Supports MDX
 * @property {string} [default] The default value for the field if omitted. Supports MDX
 * @property {boolean} [required] If the field is required
 * @property {boolean} [nullable] If the field is nullable
 * @property {boolean} [deprecated] If the field is deprecated
 */

/**
 * Renders a table for api fields
 * @param {object} props
 * @param {object.<string,FieldInfo>} props.fields The fields as a dictionary where the key is the field name and the value is an object with details
 * @param {string | FieldInfo} [props.paginatedData] If supplied, prefills with the fields for paginated content.
 * As a string this will be the type for `Data`. As an object it will be the full definition for `Data`.
 * fields from `fields` will be added to the beginning of the table
 * @param {boolean} [props.searchResultFields] If common search result response fields should be prefilled
 * @returns {JSX} Rendered table
 */
export default function FieldTable({ fields = {}, paginatedData, searchResultFields }) {
  let displayedFields = fields;

  if (searchResultFields) {
    displayedFields = {
      ...displayedFields,
      QueryID: {
        description: "The UUID of the search query. Can be used on the [Browse Tracks](./tracks#browse-tracks) endpoint for more results",
        type: "string",
        required: true,
      },
      SearchType: {
        description: "Always an empty string",
        type: "string",
        required: true,
      },
      EntityLabel: {
        description: "Always an empty string",
        type: "string",
        required: true,
      },
      MatchedEntities: {
        description: "Always an empty array",
        type: "array",
        required: true,
      },
      KeywordMatches: {
        description: "Always `null`",
        type: "null",
        required: true,
      },
      KeywordTotal: {
        description: "Always `0`",
        type: "integer",
        required: true,
      },
      SimilarTo: {
        description: "Whether the search is for similarity with another entity",
        type: "boolean",
        required: true,
      },
    }
  }

  if (paginatedData) {
    displayedFields = {
      ...displayedFields,
      Data:
        typeof paginatedData == "object"
          ? paginatedData
          : {
              type: paginatedData,
              description: "The returned data",
              required: true,
            },
      Limit: {
        type: "integer",
        description: "The limit used",
        required: true,
      },
      Offset: {
        type: "integer",
        description: "The offset used",
        required: true,
      },
      Total: {
        type: "integer",
        description: "The total number of data entries",
        required: true,
      },
      BeginDate: {
        type: "ISO8601 Timestamp",
        description: "Always `0001-01-01T00:00:00Z`",
        required: true,
      },
      EndDate: {
        type: "ISO8601 Timestamp",
        description: "Always `0001-01-01T00:00:00Z`",
        required: true,
      },
      Columns: {
        type: "null",
        description: "Always `null`",
        required: true,
      },
      Count: {
        type: "integer",
        description: "Always `0`",
        required: true,
      },
    };
  }

  const showDefault = Object.values(fields).some((o) =>
    o.hasOwnProperty("default"),
  );

  return (
    <table>
      <thead>
        <tr>
          <th>Field</th>
          <th>Type</th>
          {showDefault && <th>Default</th>}
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(displayedFields).map(([fieldName, field]) => {
          const FieldNameWrap = field.deprecated ? "s" : Fragment;

          return (
            <tr key={fieldName}>
              <td>
                <pre>
                  <FieldNameWrap>
                    {fieldName}
                    {!field.required ? "?" : ""}
                  </FieldNameWrap>
                </pre>
              </td>
              <td>
                <MdxStringWrapper
                  content={`${field.nullable ? "?" : ""}${field.type}`}
                />
              </td>
              {showDefault && (
                <td>
                  <MdxStringWrapper content={field.default} />
                </td>
              )}
              <td>
                <MdxStringWrapper content={field.description} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
