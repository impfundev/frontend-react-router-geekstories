import moment from "moment";
import type { PostListProps } from "~/admin/types";

export const PostList = ({ posts, onEdit, onDelete }: PostListProps) => {
  return (
    <ul className="list border" id="list">
      <li>
        <div className="max">
          <div className="grid middle-align">
            <span className="s3 text-xl">
              <b>Title</b>
            </span>
            <span className="s3 text-xl">
              <b>Author</b>
            </span>
            <span className="s3 text-xl">
              <b>Date</b>
            </span>
            <span className="s3 text-xl">
              <b>Status</b>
            </span>
          </div>
        </div>
        <div className="w-10"></div>
        <div className="w-10"></div>
      </li>
      {posts.map((p) => {
        const date = new Date(p.update_at);
        const dateRelative = moment(p.update_at).calendar();

        return (
          <li key={p.id}>
            <div className="max">
              <div className="grid middle-align">
                <div className="s3 text-lg wrap">{p.title}</div>
                <div className="s3">{p.author && p.author.name}</div>
                <div className="s3">
                  {date.toLocaleDateString()} {dateRelative}
                </div>
                <div className="s3">
                  <div
                    className={`chip ${p.published ? "primary" : "surface-container-highest"}`}
                  >
                    {p.published ? "Published" : "Draft"}
                  </div>
                </div>
              </div>
            </div>
            <button className="circle border" onClick={() => onEdit?.(p)}>
              <i>edit_note</i>
              <div className="tooltip">Edit</div>
            </button>
            <button className="circle error" onClick={() => onDelete?.(p)}>
              <i>delete</i>
              <div className="tooltip">Delete</div>
            </button>
          </li>
        );
      })}
    </ul>
  );
};
