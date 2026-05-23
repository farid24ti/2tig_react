import { useState } from "react";
import frameworkData from "./framework.json";

export default function FrameworkListSearchFilter() {

  const [dataForm, setDataForm] = useState({
    searchTerm: "",
    selectedTag: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataForm({
      ...dataForm,
      [name]: value,
    });
  };

  const _searchTerm = dataForm.searchTerm.toLowerCase();

  const filteredFrameworks = frameworkData.filter((framework) => {
    const matchesSearch =
      framework.name.toLowerCase().includes(_searchTerm) ||
      framework.description.toLowerCase().includes(_searchTerm);

    const matchesTag = dataForm.selectedTag
      ? framework.tags.includes(dataForm.selectedTag)
      : true;

    return matchesSearch && matchesTag;
  });

  const allTags = [
    ...new Set(
      frameworkData.flatMap((framework) => framework.tags)
    ),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-10 px-6">

      {/* 🔥 HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold">
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
            FARID JELAS GANTENG
        </span>

        <span> 😎</span>
        <span className="text-red-500"> !!</span>
        </h1>

        <p className="text-gray-600 mt-2 text-sm">
          Explore JavaScript Frameworks with Modern UI
        </p>
      </div>

      {/* 🔍 SEARCH */}
      <div className="max-w-2xl mx-auto">
        <input
          type="text"
          name="searchTerm"
          placeholder="🔍 Search framework..."
          className="w-full p-3 border border-gray-300 rounded-xl mb-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={dataForm.searchTerm}
          onChange={handleChange}
        />

        {/* 🔽 FILTER */}
        <select
          name="selectedTag"
          className="w-full p-3 border border-gray-300 rounded-xl mb-8 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={dataForm.selectedTag}
          onChange={handleChange}
        >
          <option value="">All Tags</option>
          {allTags.map((tag, index) => (
            <option key={index} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {/* 📦 CARD GRID */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">

        {filteredFrameworks.length > 0 ? (
          filteredFrameworks.map((item, index) => (
            <div
              key={index}
              className="relative bg-white/70 backdrop-blur-lg rounded-2xl p-5 border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >

              {/* Accent */}
              <div className="h-1 w-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-t-2xl absolute top-0 left-0"></div>

              {/* Name */}
              <h2 className="text-lg font-semibold text-gray-900 mt-2">
                {item.name}
              </h2>

              {/* Description */}
              <p className="text-sm text-gray-600 mt-1 mb-3">
                {item.description}
              </p>

              {/* Details */}
              <div className="text-xs text-gray-500 mb-3 space-y-1">
                <p>👨‍💻 {item.details.developer}</p>
                <p>📅 {item.details.releaseYear}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {item.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href={item.details.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-indigo-500 px-3 py-1.5 rounded-md hover:opacity-90 transition"
              >
                Explore →
              </a>

            </div>
          ))
        ) : (
          // ❗ EMPTY STATE
          <p className="text-center col-span-full text-gray-500">
            Data tidak ditemukan 😢
          </p>
        )}

      </div>
    </div>
  );
}