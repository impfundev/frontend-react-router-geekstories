import { api } from "~/api";
import type { FetchResponse, Tag } from "~/admin/types";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Search } from "~/admin/ui/Search";
import { Pagination } from "~/admin/ui/Pagination";
import { DeleteDialog } from "~/admin/ui/DeleteDialog";
import { TagList } from "./list";

export const TagsPage = () => {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  const [tags, setTags] = useState<Tag[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);

  const [selectedDeleteTag, setSelectedDeleteTag] = useState<Tag>();
  const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
  const perPage = 10;

  const fetchList = async () => {
    const start = page * perPage;
    const url = `${api.tags.list}?start=${start}&length=${perPage}&search=${encodeURIComponent(
      search
    )}`;

    const res = await fetch(url, {
      method: "GET",
      cache: "no-cache",
      credentials: "include",
    });

    if (res.ok) {
      const json: FetchResponse = await res.json();
      setTags(json.data);
      setTotal(json.recordsFiltered);
    }
  };

  const handleDelete = async (tag: Tag) => {
    const url = `${api.tags.delete}/${tag.id}`;
    const res = await fetch(url, {
      method: "DELETE",
      cache: "no-cache",
      credentials: "include",
    });

    if (res.ok) {
      await fetchList();
      setOpenDeleteDialog(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchList();
    })();

    setMounted(true);
  }, [page, search]);

  if (mounted)
    return (
      <>
        <div className="grid">
          <div className="s11">
            <Search value={search} onChange={setSearch} />
          </div>
          <div className="s1">
            <Link to="add">
              <button>
                <i>add</i>
                Add
              </button>
            </Link>
          </div>
        </div>

        <TagList
          tags={tags}
          onEdit={(tag) => navigate(`edit/${tag.id}`)}
          onDelete={(tag) => {
            setSelectedDeleteTag(tag);
            setOpenDeleteDialog(true);
          }}
        />

        <Pagination
          page={page}
          perPage={perPage}
          total={total}
          onChange={setPage}
        />

        <DeleteDialog
          openDialog={openDeleteDialog}
          setOpenDialog={() => setOpenDeleteDialog(false)}
          handleDelete={() =>
            selectedDeleteTag && handleDelete(selectedDeleteTag)
          }
        />
      </>
    );
};
