import { useEffect, useState } from "react";
import api from "../../api/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  // GET USERS

  useEffect(() => {
    const getUsers = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/admin/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Users:", response.data);

        setUsers(response.data.users || []);
      } catch (error) {
        console.log(
          "Failed to fetch users:",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  // DELETE USER

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/admin/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("User deleted successfully");

      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
    } catch (error) {
      console.log(
        "Failed to delete user:",
        error.response?.data || error.message
      );
    }
  };

  // OPEN EDIT FORM

  const handleEdit = (user) => {
    setEditingUser({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  };

  // UPDATE USER

  const handleUpdate = async () => {
    if (!editingUser) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await api.put(
        `/admin/users/${editingUser._id}`,
        {
          name: editingUser.name,
          email: editingUser.email,
          role: editingUser.role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("User updated successfully:", response.data);

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === editingUser._id ? response.data.user : user
        )
      );

      setEditingUser(null);
    } catch (error) {
      console.log(
        "Failed to update user:",
        error.response?.data || error.message
      );
    }
  };

  // LOADING

  if (loading) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-700">Loading users...</h1>
      </div>
    );
  }

  return (
    <div>
      {/* HEADER */}

      <div>
        <h1 className="text-3xl font-bold text-gray-800">Users Management</h1>

        <p className="mt-2 text-gray-500">Manage all registered users.</p>
      </div>

      {/* EDIT USER FORM */}

      {editingUser && (
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">Edit User</h2>

          <div className="space-y-5">
            {/* NAME */}

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Name
              </label>

              <input
                type="text"
                value={editingUser.name}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    name: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 transition outline-none focus:border-blue-500"
                placeholder="Enter name"
              />
            </div>

            {/* EMAIL */}

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                value={editingUser.email}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    email: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 transition outline-none focus:border-blue-500"
                placeholder="Enter email"
              />
            </div>

            {/* ROLE */}

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Role
              </label>

              <select
                value={editingUser.role}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    role: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 transition outline-none focus:border-blue-500"
              >
                <option value="user">User</option>

                <option value="admin">Admin</option>
              </select>
            </div>

            {/* BUTTONS */}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={handleUpdate}
                className="rounded-lg bg-green-600 px-5 py-3 font-medium text-white transition hover:bg-green-700"
              >
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="rounded-lg bg-gray-500 px-5 py-3 font-medium text-white transition hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* USERS TABLE */}

      <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-gray-700">
                Name
              </th>

              <th className="px-6 py-4 text-left font-semibold text-gray-700">
                Email
              </th>

              <th className="px-6 py-4 text-left font-semibold text-gray-700">
                Role
              </th>

              <th className="px-6 py-4 text-left font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="px-6 py-10 text-center text-gray-500"
                >
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user._id} className="border-t hover:bg-gray-50">
                  {/* NAME */}

                  <td className="px-6 py-4">{user.name}</td>

                  {/* EMAIL */}

                  <td className="px-6 py-4">{user.email}</td>

                  {/* ROLE */}

                  <td className="px-6 py-4">
                    <span
                      className={
                        user.role === "admin"
                          ? "rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-700"
                          : "rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
                      }
                    >
                      {user.role}
                    </span>
                  </td>

                  {/* ACTION */}

                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(user)}
                        className="rounded-lg bg-blue-500 px-4 py-2 font-medium text-white transition hover:bg-blue-600"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(user._id)}
                        className="rounded-lg bg-red-500 px-4 py-2 font-medium text-white transition hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
