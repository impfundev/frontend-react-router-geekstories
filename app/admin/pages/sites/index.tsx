import { api } from "~/api";
import type { FetchResponse, Site } from "~/admin/types";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Search } from "~/admin/ui/Search";
import { Pagination } from "~/admin/ui/Pagination";
import { DeleteDialog } from "~/admin/ui/DeleteDialog";
import { SiteList } from "./list";

export const SitesPage = () => {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  const [sites, setSites] = useState<Site[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);

  const [selectedDeleteSite, setSelectedDeleteSite] = useState<Site>();
  const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
  const perPage = 10;

  const fetchList = async () => {
    const start = page * perPage;
    const url = `${api.sites.list}?start=${start}&length=${perPage}&search=${encodeURIComponent(
      search
    )}`;

    const res = await fetch(url, {
      method: "GET",
      cache: "no-cache",
      credentials: "include",
    });

    if (res.ok) {
      const json: FetchResponse = await res.json();
      setSites(json.data);
      setTotal(json.recordsFiltered);
    }
  };

  const handleDelete = async (site: Site) => {
    const url = `${api.sites.delete}/${site.id}`;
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

        <SiteList
          sites={sites}
          onEdit={(site) => navigate(`edit/${site.id}`)}
          onDelete={(site) => {
            setSelectedDeleteSite(site);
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
            selectedDeleteSite && handleDelete(selectedDeleteSite)
          }
        />
      </>
    );
};
