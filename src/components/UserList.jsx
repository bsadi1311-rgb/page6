import { useState, useEffect } from "react";
import axios from "axios";
import { base_url, image_url } from "../config/config";

import Button from "@mui/material/Button";

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";

import AddModal from "./AddModal";

export default function UserList() {
  const [users, setUsers] = useState([]);

  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  // DELETE
  async function deleteUser(id) {
    try {
      await axios.delete(`${base_url}?id=${id}`);

      getUsers();
    } catch (error) {
      console.error(error);
    }
  }
  // GET
  async function getUsers() {
    try {
      const { data } = await axios.get(base_url);

      setUsers(data.data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getUsers();
  }, []);
  async function addUser(e) {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);

    if (image) {
      formData.append("images", image);
    }

    await axios.post(base_url, formData);

    await getUsers();

    setOpen(false);
    setName("");
    setDescription("");
    setImage(null);
  } catch (error) {
    console.log("ADD ERROR:", error.response?.data || error);
  }
}
  // OPEN EDIT
  function handleEdit(el) {
    setOpen(true);

    setEditMode(true);

    setEditId(el.id);

    setName(el.name);
    setDescription(el.description);
  }

  // PUT
  async function putUser(e) {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("Id", editId);
      formData.append("Name", name);
      formData.append("Description", description);

      if (image) {
        formData.append("Images", image);
      }
      await axios.put(base_url, {
        id: editId,
        name,
        description,
      });

      await getUsers();

      setOpen(false);

      setEditMode(false);

      setName("");
      setDescription("");
      setImage(null);
    } catch (error) {
      console.error(error.response?.data || error);
    }
  }

  return (
    <>
      <div className="w-[95%] m-auto p-4 md:p-5 rounded-2xl bg-[#191919] mt-10 md:mt-20">
        <h1 className="text-2xl md:text-4xl font-bold text-white">
          Key Features of Our Projects
        </h1>
      </div>
       <Button
          variant="contained"
          onClick={() => {
            setOpen(true);
            setEditMode(false);
          }}
        >
          Add User
        </Button>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-5 md:p-10 text-white">
        {users.map((el) => (
          <div key={el.id} className="bg-[#191919] p-5 rounded-xl">
            <img
              src={
                el.images?.length
                  ? `${image_url}/${el.images[0].imageName}`
                  : s2
              }
              className="w-full h-[200px] md:h-[250px] object-cover rounded-xl"
              alt=""
            />

            <h1 className="text-xl md:text-2xl font-bold mt-3">{el.name}</h1>

            <p className="text-gray-500 mt-2">{el.description}</p>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button
                variant="contained"
                color="error"
                onClick={() => deleteUser(el.id)}
              >
                Delete
              </Button>

              <Button
                variant="contained"
                color="inherit"
                onClick={() => handleEdit(el)}
              >
                Edit
              </Button>
            </div>
          </div>
        ))}
        {/* EDIT MODAL */}
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>{editMode ? "Edit User" : "Add User"}</DialogTitle>

          <DialogContent>
            {editMode ? (
              <form onSubmit={putUser} className="flex flex-col gap-4 mt-3">
                <TextField
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  fullWidth
                />

                <TextField
                  label="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  fullWidth
                />

                <Button type="submit" variant="contained">
                  Save
                </Button>
              </form>
            ) : (
              <AddModal
                open={open}
                setOpen={setOpen}
                addUser={addUser}
                name={name}
                setName={setName}
                description={description}
                setDescription={setDescription}
                setImage={setImage}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
