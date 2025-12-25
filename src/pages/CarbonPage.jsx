import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { toast } from "react-toastify";

export default function CarbonRegister() {
  const { t } = useLanguage();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    landSize: "",
    landUnit: "acres",
    location: "",
    treeType: "",
    treeCount: "",
    ownershipDoc: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.landSize) {
      toast.error(t("fillRequiredFields"));
      return;
    }

    console.log("Form Submitted:", form);
    toast.success(t("registrationSuccess"));

    setForm({
      name: "",
      phone: "",
      landSize: "",
      landUnit: "acres",
      location: "",
      treeType: "",
      treeCount: "",
      ownershipDoc: null,
    });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex justify-center py-10 px-4"
      style={{
        backgroundImage:
          "url('https://media.smallbiztrends.com/2025/06/moravian-rolling-landscape-with-trees.jpg')",
      }}
    >
      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-green-700">
          {t("Carbon Credits Land Registration")}
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block font-semibold">{t("Farmer Name")}</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder={t("farmerNamePlaceholder")}
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block font-semibold">{t("Phone Number")}</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder={t("phonePlaceholder")}
              required
            />
          </div>

          {/* Land Size */}
          <div>
            <label className="block font-semibold">{t("landSizeLabel")}</label>
            <div className="flex gap-2">
              <input
                type="number"
                name="landSize"
                value={form.landSize}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                placeholder={t("landSizePlaceholder")}
                required
              />
              <select
                name="landUnit"
                value={form.landUnit}
                onChange={handleChange}
                className="border p-2 rounded"
              >
                <option value="acres">{t("landUnitAcres")}</option>
                <option value="hectares">{t("landUnitHectares")}</option>
              </select>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block font-semibold">{t("locationLabel")}</label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder={t("locationPlaceholder")}
              required
            />
          </div>

          {/* Tree Type */}
          <div>
            <label className="block font-semibold">{t("Tree Type")}</label>
            <input
              type="text"
              name="treeType"
              value={form.treeType}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder={t("Tree Type")}
            />
          </div>

          {/* Tree Count */}
          <div>
            <label className="block font-semibold">{t("Tree Count")}</label>
            <input
              type="number"
              name="treeCount"
              value={form.treeCount}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder={t("Tree Count")}
            />
          </div>

          {/* Document Upload */}
          <div>
            <label className="block font-semibold">{t("Ownership Doc")}</label>
            <input
              type="file"
              name="ownershipDoc"
              onChange={handleChange}
              className="w-full"
            />
            {/* <p className="text-xs text-gray-600 mt-1">{t("ownershipDocHint")}</p> */}
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
          >
            {t("Register Land")}
          </button>
        </form>
      </div>
    </div>
  );
}
