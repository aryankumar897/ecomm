// "use client";

// import { Box, Typography, Divider, Switch, FormControlLabel } from "@mui/material";
// import { useState } from "react";
// import FormInput from "@/components/form/FormInput";
// import FormSelect from "@/components/form/FormSelect";
// import FormButton from "@/components/form/FormButton";
// import styles from "./styles";

// export default function CategoryForm() {
//   const [form, setForm] = useState({
//     name: "",
//     slug: "",
//     parent_id: "",
//     is_active: true,
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   return (
//     <Box>
//       <Typography sx={styles.title}>Create Category</Typography>

//       <Divider sx={styles.divider} />

//       {/* Name */}
//       <FormInput
//         label="Name *"
//         name="name"
//         value={form.name}
//         onChange={handleChange}
//         sx={{ mb: 2 }}
//       />

//       {/* Slug */}
//       <FormInput
//         label="Slug *"
//         name="slug"
//         value={form.slug}
//         onChange={handleChange}
//         sx={{ mb: 2 }}
//       />

//       {/* Parent Category */}
//       <FormSelect
//         label="Parent Category"
//         name="parent_id"
//         value={form.parent_id}
//         onChange={handleChange}
//         options={[
//           { label: "None (Root)", value: "" },
//           { label: "Computer", value: "1" },
//           { label: "Mobile", value: "2" },
//         ]}
//         sx={{ mb: 2 }}
//       />

//       {/* Active Switch */}
//       <FormControlLabel
//         control={
//           <Switch
//             checked={form.is_active}
//             onChange={(e) =>
//               setForm((prev) => ({
//                 ...prev,
//                 is_active: e.target.checked,
//               }))
//             }
//           />
//         }
//         label="Active"
//       />

//       {/* Buttons */}
//       <Box sx={styles.actions}>
//         <FormButton>Save</FormButton>
//       </Box>
//     </Box>
//   );
// }




// "use client";

// import { Box, Typography, Divider, Switch, FormControlLabel } from "@mui/material";
// import { useState, useEffect } from "react";
// import { Toaster, toast } from "react-hot-toast";
// import FormInput from "@/components/form/FormInput";
// import FormSelect from "@/components/form/FormSelect";
// import FormButton from "@/components/form/FormButton";
// import styles from "./styles";

// export default function CategoryForm({ selectedCategory, onSave, categories = [] }) {
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     slug: "",
//     parent_id: "",
//     is_active: true,
//   });
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     if (selectedCategory && selectedCategory._id) {
//       setFormData({
//         name: selectedCategory.name || "",
//         slug: selectedCategory.slug || "",
//         parent_id: selectedCategory.parent_id || "",
//         is_active: selectedCategory.is_active !== undefined ? selectedCategory.is_active : true,
//       });
//     } else {
//       setFormData({
//         name: "",
//         slug: "",
//         parent_id: "",
//         is_active: true,
//       });
//     }
//     setErrors({});
//   }, [selectedCategory]);

//   const generateSlug = (name) => {
//     return name
//       .toLowerCase()
//       .replace(/[^a-z0-9]+/g, "-")
//       .replace(/^-|-$/g, "");
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
    
//     if (name === "name") {
//       const slug = generateSlug(value);
//       setFormData(prev => ({
//         ...prev,
//         [name]: value,
//         slug: selectedCategory && selectedCategory.name === prev.name ? prev.slug : slug
//       }));
//     } else {
//       setFormData(prev => ({ ...prev, [name]: value }));
//     }
    
//     // Clear error for this field
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: "" }));
//     }
//   };

//   const handleSwitchChange = (e) => {
//     setFormData(prev => ({ ...prev, is_active: e.target.checked }));
//   };

//   const validateForm = () => {
//     const newErrors = {};
    
//     if (!formData.name.trim()) {
//       newErrors.name = "Name is required";
//     }
    
//     if (!formData.slug.trim()) {
//       newErrors.slug = "Slug is required";
//     } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
//       newErrors.slug = "Slug can only contain lowercase letters, numbers, and hyphens";
//     }
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const onSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) {
//       toast.error("Please fix the errors in the form");
//       return;
//     }
    
//     setLoading(true);
    
//     try {
//       const url = selectedCategory && selectedCategory._id
//         ? `${process.env.API}/admin/categories/${selectedCategory._id}`
//         : `${process.env.API}/admin/categories`;
      
//       const method = selectedCategory && selectedCategory._id ? "PUT" : "POST";
      
//       const response = await fetch(url, {
//         method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });
      
//       const result = await response.json();
      
//       if (result.success) {
//         toast.success(selectedCategory && selectedCategory._id ? "Category updated successfully!" : "Category created successfully!");
//         setFormData({
//           name: "",
//           slug: "",
//           parent_id: "",
//           is_active: true,
//         });
//         if (onSave) onSave(result.data);
//       } else {
//         toast.error(result.error || "Something went wrong!");
//       }
//     } catch (error) {
//       toast.error("Failed to save category!");
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancel = () => {
//     setFormData({
//       name: "",
//       slug: "",
//       parent_id: "",
//       is_active: true,
//     });
//     setErrors({});
//     if (onSave) onSave(null);
//   };

//   // Prepare parent category options
//   const getCategoryOptions = () => {
//     const buildOptions = (items, level = 0, parentId = null) => {
//       let options = [];
//       const filtered = items.filter(cat =>
//         cat.parent_id === parentId &&
//         (!selectedCategory || !selectedCategory._id || cat._id !== selectedCategory._id)
//       );
      
//       filtered.forEach(cat => {
//         options.push({
//           label: "  ".repeat(level) + cat.name,
//           value: cat._id,
//         });
//         options.push(...buildOptions(items, level + 1, cat._id));
//       });
      
//       return options;
//     };
    
//     return [
//       { label: "None (Root Category)", value: "" },
//       ...buildOptions(categories),
//     ];
//   };

//   return (
//     <Box>
//       <Toaster position="top-right" />
//       <Typography sx={styles.title}>
//         {selectedCategory && selectedCategory._id ? "Edit Category" : "Create Category"}
//       </Typography>

//       <Divider sx={styles.divider} />

//       <form onSubmit={onSubmit}>
//         {/* Name */}
//         <FormInput
//           label="Name *"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           error={errors.name}
//           sx={{ mb: 2 }}
//         />

//         {/* Slug */}
//         <FormInput
//           label="Slug *"
//           name="slug"
//           value={formData.slug}
//           onChange={handleChange}
//           error={errors.slug}
//           sx={{ mb: 2 }}
//         />

//         {/* Parent Category */}
//         <FormSelect
//           label="Parent Category"
//           name="parent_id"
//           value={formData.parent_id}
//           onChange={handleChange}
//           options={getCategoryOptions()}
//           sx={{ mb: 2 }}
//         />

//         {/* Active Switch */}
//         <FormControlLabel
//           control={
//             <Switch
//               checked={formData.is_active}
//               onChange={handleSwitchChange}
//             />
//           }
//           label="Active"
//           sx={{ mb: 2, display: "block" }}
//         />

//         {/* Buttons */}
//         <Box sx={styles.actions}>
//           <FormButton type="submit" loading={loading}>
//             {selectedCategory && selectedCategory._id ? "Update" : "Save"}
//           </FormButton>
//           {(selectedCategory && selectedCategory._id) && (
//             <FormButton
//               type="button"
//               variant="outlined"
//               onClick={handleCancel}
//               sx={{ ml: 1 }}
//             >
//               Cancel
//             </FormButton>
//           )}
//         </Box>
//       </form>
//     </Box>
//   );
// }







"use client";

import { Box, Typography, Divider, Switch, FormControlLabel } from "@mui/material";
import { useState, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";
import FormInput from "@/components/form/FormInput";
import FormSelect from "@/components/form/FormSelect";
import FormButton from "@/components/form/FormButton";
import styles from "./styles";

export default function CategoryForm({ selectedCategory, onSave, categories = [] }) {
 
  return (
    <Box>
      <Toaster position="top-right" />
      <Typography sx={styles.title}>
        {selectedCategory && selectedCategory._id ? "Edit Category" : "Create Category"}
      </Typography>

      <Divider sx={styles.divider} />

      <form onSubmit={onSubmit}>
        <FormInput
          label="Name *"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          sx={{ mb: 2 }}
        />

        <FormInput
          label="Slug *"
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          error={errors.slug}
          sx={{ mb: 2 }}
        />

        <FormSelect
          label="Parent Category"
          name="parent_id"
          value={formData.parent_id}
          onChange={handleChange}
          options={getCategoryOptions()}
          sx={{ mb: 2 }}
          helperText="✓ Categories can have subcategories | ✓ Subcategories can have children | ✗ Children cannot have more categories"
        />

        <FormControlLabel
          control={
            <Switch
              checked={formData.is_active}
              onChange={handleSwitchChange}
            />
          }
          label="Active"
          sx={{ mb: 2, display: "block" }}
        />

        <Box sx={styles.actions}>
          <FormButton type="submit" loading={loading}>
            {selectedCategory && selectedCategory._id ? "Update" : "Save"}
          </FormButton>
          {(selectedCategory && selectedCategory._id) && (
            <FormButton
              type="button"
              variant="outlined"
              onClick={handleCancel}
              sx={{ ml: 1 }}
            >
              Cancel
            </FormButton>
          )}
        </Box>
      </form>
    </Box>
  );
}