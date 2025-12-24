type PaginateProps = {
  page: number;
  perPage: number;
  total: number;
  onChange: (page: number) => void;
};

export const Pagination = ({
  page,
  perPage,
  total,
  onChange,
}: PaginateProps) => {
  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="top-padding grid" id="pagination">
      <button
        type="button"
        className="border"
        disabled={page === 0}
        onClick={() => onChange(page - 1)}
      >
        Prev
      </button>

      {Array.from({ length: totalPages }).map((_, i) => (
        <button
          key={i}
          type="button"
          className={page === i ? "border" : ""}
          onClick={() => onChange(i)}
        >
          {i + 1}
        </button>
      ))}

      <button
        type="button"
        className="border"
        disabled={page >= totalPages - 1}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
};
