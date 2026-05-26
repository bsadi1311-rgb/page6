import Button from "@mui/material/Button";

export default function AddModal({
  open,
  setOpen,
  addUser,
  name,
  setName,
  description,
  setDescription,
  setImage,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <form
        onSubmit={addUser}
        className="bg-white p-6 rounded-2xl w-[400px]"
      >
        <h1 className="text-2xl font-bold mb-5 text-black">
          Add User
        </h1>

        {/* NAME */}
        <input
          type="text"
          placeholder="User name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border w-full p-3 rounded-xl outline-none text-black mb-4"
        />

        {/* DESCRIPTION */}
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border w-full p-3 rounded-xl outline-none text-black mb-4"
        />

        {/* IMAGE */}
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="mb-4 text-black"
        />

        <div className="flex gap-3 mt-5">
          <Button type="submit" variant="contained">
            Save
          </Button>

          <Button
            variant="outlined"
            color="error"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}