import React, { useEffect, useState } from "react";
import type { FetchResponse, Tag } from "../types";
import { api } from "~/api";

interface TagsComboboxProps {
  name: string;
  values: {
    id: string;
    name: string;
  }[];
  setFieldValue: (field: string, value: any) => void;
}

export const TagsCombobox = ({
  name,
  values,
  setFieldValue,
}: TagsComboboxProps) => {
  const [tags, setTags] = useState<Tag[]>([]);
  const [filterTerm, setFilterTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const choicesTags = tags.filter((tag) => !values.find((t) => t.id == tag.id));

  const filteredAvailableTags =
    filterTerm && filterTerm !== ""
      ? choicesTags.filter((tag) =>
          tag.name.toLowerCase().includes(filterTerm.toLowerCase())
        )
      : choicesTags;

  const handleSelectTag = (tag: any) => {
    setFieldValue(name, [...values, tag]);
    setFilterTerm("");
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFieldValue(
      name,
      values.filter((tag) => tag.id !== tagToRemove)
    );
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterTerm(e.target.value);
  };

  const fetchList = async () => {
    const res = await fetch(api.tags.list, {
      method: "GET",
      cache: "no-cache",
      credentials: "include",
    });

    if (res.ok) {
      const json: FetchResponse = await res.json();
      setTags(json.data);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="form-group">
      <nav>
        {values.map((tag) => (
          <div key={tag.id} className="chip">
            <span>{tag.name}</span>
            <a
              className="transparent no-padding circle error-text"
              onClick={() => handleRemoveTag(tag.id)}
            >
              <i>close</i>
            </a>
          </div>
        ))}
      </nav>

      <div className="field border">
        <input
          type="text"
          value={filterTerm}
          onChange={handleFilterChange}
          onFocus={() => setMenuOpen(true)}
          onBlur={() => setMenuOpen(false)}
          placeholder="Select tags"
        />
      </div>

      <div className="no-padding no-margin">
        {filteredAvailableTags.length > 0 && (
          <menu className={`min ${menuOpen && "active"}`}>
            {filteredAvailableTags.map((tag) => (
              <li
                key={tag.id}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTag(tag);
                }}
              >
                <i>add</i>
                <div>{tag.name}</div>
              </li>
            ))}
          </menu>
        )}
      </div>
    </div>
  );
};
