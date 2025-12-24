import { useEffect, useState } from "react";
import type { FetchResponse, Post } from "~/admin/types";

import { PostList } from "./list";
import { Search } from "../../ui/Search";
import { Pagination } from "../../ui/Pagination";
import { Link, useNavigate } from "react-router";
import { api } from "~/api/index";
import { DeleteDialog } from "~/admin/ui/DeleteDialog";

export const PostsPage = () => {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);

  const [selectedDeletePost, setSelectedDeletePost] = useState<Post>();
  const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
  const perPage = 10;

  const fetchList = async () => {
    const start = page * perPage;
    const url = `${api.posts.list}?start=${start}&length=${perPage}&search=${encodeURIComponent(
      search
    )}`;

    const res = await fetch(url, {
      method: "GET",
      cache: "no-cache",
      credentials: "include",
    });

    if (res.ok) {
      const json: FetchResponse = await res.json();
      setPosts(json.data);
      setTotal(json.recordsFiltered);
    }
  };

  const handleDelete = async (post: Post) => {
    const url = `${api.posts.delete}/${post.id}`;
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

        <PostList
          posts={posts}
          onEdit={(post) => navigate(`edit/${post.id}`)}
          onDelete={(post) => {
            setSelectedDeletePost(post);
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
            selectedDeletePost && handleDelete(selectedDeletePost)
          }
        />
      </>
    );
};
