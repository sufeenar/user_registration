import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { validate } from "../validate";
import { fetchUsers, addUser } from "../slice";

export default function Registration() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((s) => s.user);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(validate) });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const onSubmit = (data) => {
    dispatch(addUser(data));
    reset();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Form Section */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-md space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-800">Add User</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col">
            <input
              {...register("name")}
              placeholder="Name"
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.name && (
              <span className="text-red-500 text-sm mt-1">{errors.name.message}</span>
            )}
          </div>

          <div className="flex flex-col">
            <input
              {...register("email")}
              placeholder="Email"
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.email && (
              <span className="text-red-500 text-sm mt-1">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col">
            <input
              {...register("mobile")}
              placeholder="Mobile"
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.mobile && (
              <span className="text-red-500 text-sm mt-1">{errors.mobile.message}</span>
            )}
          </div>
        </div>

        {error && <p className="text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-md disabled:opacity-50 transition"
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </form>

      {/* User List Section */}
      <div className="bg-white p-6 rounded-2xl shadow-md overflow-x-auto">
        <h2 className="text-xl font-bold text-gray-800 mb-4">User List</h2>
        <table className="min-w-full border border-gray-200">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="py-2 px-4 text-left">Name</th>
              <th className="py-2 px-4 text-left">Email</th>
              <th className="py-2 px-4 text-left">Mobile</th>
            </tr>
          </thead>
          <tbody>
            {list.map((u) => (
              <tr
                key={u.id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="py-2 px-4">{u.name}</td>
                <td className="py-2 px-4">{u.email}</td>
                <td className="py-2 px-4">{u.mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
