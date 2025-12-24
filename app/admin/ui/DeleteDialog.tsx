interface DeleteDialogProps {
  openDialog: boolean;
  setOpenDialog: (isOpen: boolean) => void;
  handleDelete: () => void;
}

export const DeleteDialog = ({
  openDialog,
  setOpenDialog,
  handleDelete,
}: DeleteDialogProps) => {
  return (
    <dialog className={openDialog ? "active" : ""}>
      <h5>Are you sure want to delete this data?</h5>
      <div>This action cannot be undone</div>
      <nav className="right-align no-space">
        <button
          className="transparent link"
          onClick={() => setOpenDialog(false)}
        >
          Cancel
        </button>
        <button className="error" onClick={() => handleDelete()}>
          Delete
        </button>
      </nav>
    </dialog>
  );
};
