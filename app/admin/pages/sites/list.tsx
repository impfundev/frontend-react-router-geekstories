import moment from "moment";
import type { SiteListProps } from "~/admin/types";

export const SiteList = ({ sites, onEdit, onDelete }: SiteListProps) => {
  return (
    <ul className="list border" id="list">
      <li>
        <div className="max">
          <div className="grid middle-align">
            <span className="s4 text-xl">
              <b>Name</b>
            </span>
            <span className="s4 text-xl">
              <b>Used</b>
            </span>
            <span className="s4 text-xl">
              <b>Date</b>
            </span>
          </div>
        </div>
        <div className="w-10"></div>
        <div className="w-10"></div>
      </li>
      {sites.map((p) => {
        const date = new Date(p.update_at);
        const dateRelative = moment(p.update_at).calendar();
        console.log(p);
        return (
          <li key={p.id}>
            <div className="max">
              <div className="grid middle-align">
                <span className="s4 text-lg">{p.name}</span>
                <div className="s4">
                  <div
                    className={`chip ${p.is_used ? "primary" : "surface-container-highest"}`}
                  >
                    {p.is_used ? "Used" : "Draft"}
                  </div>
                </div>
                <div className="s4">
                  {date.toLocaleDateString()} {dateRelative}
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
