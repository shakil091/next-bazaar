"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiUploadCloud, FiPlus, FiTrash2 } from "react-icons/fi";
import Image from "next/image";

export default function AddProductPage() {
  const router = useRouter();
  const formRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [specifications, setSpecifications] = useState([
    { key: "", value: "" },
  ]);

  // ... (Image and Specifications handlers remain the same)
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };
  const handleImageChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };
  const handleSpecChange = (index, event) => {
    const values = [...specifications];
    values[index][event.target.name] = event.target.value;
    setSpecifications(values);
  };
  const addSpecField = () => {
    setSpecifications([...specifications, { key: "", value: "" }]);
  };
  const removeSpecField = (index) => {
    const values = [...specifications];
    values.splice(index, 1);
    setSpecifications(values);
  };

  //  Form Submit Handler 
  async function handleSubmit(event) {
    event.preventDefault();
    if (!imageFile) {
      toast.error("Please upload a product image.");
      return;
    }
    setIsLoading(true);

    // Step 1: Upload image to ImgBB
    const imageUploadToast = toast.loading("Uploading image...");
    const imgbbFormData = new FormData();
    imgbbFormData.append("image", imageFile);
    let imageUrl = "";
    try {
      const imgbbRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        { method: "POST", body: imgbbFormData }
      );
      const imgbbJson = await imgbbRes.json();
      if (!imgbbJson.success) throw new Error(imgbbJson.error.message);
      imageUrl = imgbbJson.data.url;
      toast.success("Image uploaded successfully!", { id: imageUploadToast });
    } catch (error) {
      toast.error(`Image upload failed: ${error.message}`, {
        id: imageUploadToast,
      });
      setIsLoading(false);
      return;
    }

    // Step 2: Prepare product data using FormData and the form ref
    const formData = new FormData(formRef.current);করুন
    const specObject = specifications.reduce((obj, item) => {
      if (item.key) obj[item.key] = item.value;
      return obj;
    }, {});

    const productData = {
      name: formData.get("name"),
      brand: formData.get("brand"),
      sku: formData.get("sku"),
      category: formData.get("category"),
      price: parseFloat(formData.get("price")),
      stock: parseInt(formData.get("stock"), 10),
      description: formData.get("description"),
      details: formData.get("details"),
      warranty: formData.get("warranty"),
      imageUrl,
      specifications: specObject,
      ratings: { average: 0, count: 0 },
      reviews: [],
    };

    // Step 3: Submit product data to your API
    const productSaveToast = toast.loading("Saving product...");
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      if (response.ok) {
        toast.success("Product added successfully!", { id: productSaveToast });
        router.push("/manage-products");
        router.refresh();
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }
    } catch (error) {
      toast.error(`Failed to save product: ${error.message}`, {
        id: productSaveToast,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Create a New Product
        </h1>
        <p className="text-gray-500 mt-1">
          Add all the details for your new product.
        </p>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-8 bg-white p-8 rounded-xl shadow-lg"
      >
        {/*  General Information Section  */}
        <div className="p-6 border border-gray-300 rounded-lg">
          <h3 className="text-xl font-semibold mb-6">General Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block mb-2 font-medium text-gray-700"
              >
                Product Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label
                htmlFor="brand"
                className="block mb-2 font-medium text-gray-700"
              >
                Brand
              </label>
              <input
                id="brand"
                name="brand"
                type="text"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label
                htmlFor="sku"
                className="block mb-2 font-medium text-gray-700"
              >
                SKU
              </label>
              <input
                id="sku"
                name="sku"
                type="text"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label
                htmlFor="category"
                className="block mb-2 font-medium text-gray-700"
              >
                Category
              </label>
              <input
                id="category"
                name="category"
                type="text"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>

        {/*  Pricing & Stock Section  */}
        <div className="p-6 border border-gray-300 rounded-lg">
          <h3 className="text-xl font-semibold mb-6">Pricing & Stock</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="price"
                className="block mb-2 font-medium text-gray-700"
              >
                Price ($)
              </label>
              <input
                id="price"
                name="price"
                type="number"
                step="0.01"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label
                htmlFor="stock"
                className="block mb-2 font-medium text-gray-700"
              >
                Stock Quantity
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>

        {/* /*  Image Upload Section  */}
          <div className="p-6 border border-gray-300 rounded-lg">
            <h3 className="text-xl font-semibold mb-6">Product Image</h3>
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`relative p-8 border-2 border-dashed rounded-lg text-center cursor-pointer ${
                dragActive ? "border-orange-500 bg-orange-50" : "border-gray-300"
              }`}
            >
              <input
                type="file"
                id="image-upload"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {imagePreview ? (
                // Use next/image for optimized image rendering
                <div className="flex justify-center">
            <Image
              src={imagePreview}
              alt="Preview"
              width={300}
              height={192}
              className="mx-auto max-h-48 rounded-lg object-contain"
              style={{ maxHeight: "12rem", width: "auto" }}
              unoptimized
              priority
            />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-gray-500">
            <FiUploadCloud size={48} className="mb-4" />
            <p className="font-semibold">
              Drag & drop files here, or click to select files
            </p>
            <span className="text-sm">PNG, JPG, WEBP recommended</span>
                </div>
              )}
            </div>
          </div>

          {/*  Descriptions Section  */}
        <div className="p-6 border border-gray-300 rounded-lg">
          <h3 className="text-xl font-semibold mb-6">Descriptions</h3>
          <div className="space-y-6">
            <div>
              <label
                htmlFor="description"
                className="block mb-2 font-medium text-gray-700"
              >
                Short Description
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows="3"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>
            <div>
              <label
                htmlFor="details"
                className="block mb-2 font-medium text-gray-700"
              >
                Full Details
              </label>
              <textarea
                id="details"
                name="details"
                required
                rows="5"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>
          </div>
        </div>

        {/*  Specifications & Warranty Section  */}
        <div className="p-6 border border-gray-300 rounded-lg">
          <h3 className="text-xl font-semibold mb-6">
            Specifications & Warranty
          </h3>
          {specifications.map((spec, index) => (
            <div key={index} className="flex items-center gap-4 mb-4">
              <input
                name="key"
                type="text"
                placeholder="e.g., Color"
                value={spec.key}
                onChange={(e) => handleSpecChange(index, e)}
                className="w-1/3 p-3 border border-gray-300 rounded-lg"
              />
              <input
                name="value"
                type="text"
                placeholder="e.g., Black"
                value={spec.value}
                onChange={(e) => handleSpecChange(index, e)}
                className="flex-1 p-3 border border-gray-300 rounded-lg"
              />
              <button
                type="button"
                onClick={() => removeSpecField(index)}
                className="p-3 text-red-500 hover:bg-red-50 rounded-lg"
              >
                <FiTrash2 size={20} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addSpecField}
            className="flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            <FiPlus /> Add Specification
          </button>
          <div className="mt-6">
            <label
              htmlFor="warranty"
              className="block mb-2 font-medium text-gray-700"
            >
              Warranty
            </label>
            <input
              id="warranty"
              name="warranty"
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        {/*  Submit Button  */}
        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-3 bg-orange-500 text-white py-3 px-8 rounded-lg font-bold text-lg hover:bg-orange-600 transition-colors disabled:bg-gray-400"
          >
            <FiUploadCloud />
            {isLoading ? "Saving..." : "Save and Publish"}
          </button>
        </div>
      </form>
    </div>
  );
}
