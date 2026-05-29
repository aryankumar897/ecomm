import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import toast from "react-hot-toast";

export const fetchBrandById = createAsyncThunk(
  "brands/fetchBrandById",
  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/brands/${id}`);

      if (!response.ok) {
        throw new Error(`failed to fetch brand: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      toast.error(`error loading brand ${error.message}`);

      throw error;
    }
  },
);

export const fetchBrands = createAsyncThunk("brands/fetchBrands", async () => {
  try {
    const response = await fetch(`${process.env.API}/admin/brands`);

    if (!response.ok) {
      throw new Error(`failed to fetch brands ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    toast.error(`error loading brands ${error.message}`);
    throw error;
  }
});

export const createBrand = createAsyncThunk(
  "brands/createBrand",
  async (brandData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${process.env.API}/admin/brands`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        body: JSON.stringify(brandData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      toast.success("Brand created successfully");

      return data;
    } catch (error) {
      toast.error(error.message);
      return rejectWithValue(error.message);
    }
  },
);

export const updateBrand = createAsyncThunk(
  "brands/updatedBrand",
  async ({ id, brandData }) => {
    try {
      const response = await fetch(`${process.env.API}/admin/brands/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(brandData),
      });

      if (!response.ok) {
        throw new Error(`failed  to updated brand ${response.status}`);
      }

      const data = await response.json();
      toast.success("brand updated successfully");

      return data;
    } catch (error) {
      toast.error(`error updatingbrand ${error.message}`);

      throw error;
    }
  },
);

export const deleteBrand = createAsyncThunk(
  "brands/deleteBrand",
  async (id) => {
    try {
      const response = await fetch(`${process.env.API}/admin/brands/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(` failed to delete  brand`);
      }

      toast.success("brand deleted successfuly");

      return id;
    } catch (error) {
      toast.error(`error deleting brand`);

      throw error;
    }
  },
);

const brandSlice = createSlice({
  name: "brands",
  initialState: {
    list: [],
    current: null,
    loading: false,
    error: null,
  },

  reducer: {},

  extraReducers: (builder) => {
    builder

      .addCase(createBrand.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(createBrand.fulfilled, (state, action) => {
        state.loading = false;

        state.list.unshift(action.payload);
      })

      .addCase(createBrand.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //fetch allbrands

      .addCase(fetchBrands.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.loading = false;

        state.list = action.payload;
      })

      .addCase(fetchBrands.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //update brands

      .addCase(updateBrand.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateBrand.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.list.findIndex((b) => b._id === action.payload);

        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })

      .addCase(updateBrand.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //delete brands

      .addCase(deleteBrand.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(deleteBrand.fulfilled, (state, action) => {
        state.loading = false;

        state.list = state.list.filter((b) => b._id !== action.payload);
      })

      .addCase(deleteBrand.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      //fetch  single brand

      .addCase(fetchBrandById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchBrandById.fulfilled, (state, action) => {
        state.loading = false;

        state.current = action.payload;

        const index = state.list.findIndex((b) => b._id === action.payload._id);

        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })

      .addCase(fetchBrandById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default brandSlice.reducer;
