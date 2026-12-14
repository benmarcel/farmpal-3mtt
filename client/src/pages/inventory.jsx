
import { useState, useEffect, useRef } from "react";
import useFetch from "../hooks/useFetch";

const initialFormData = {
  name: "",
  quantity: "",
  price: "",
  unit: "",
  category: "",
};

// Reusable Material Symbols icon
const Icon = ({ name, className = "" }) => (
  <span
    aria-hidden="true"
    className={`material-symbols-outlined ${className}`}
  >
    {name}
  </span>
);

// Format prices in Nigerian Naira
const formatCurrency = (value) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

// Select an icon based on the item category
const getCategoryIcon = (category = "") => {
  const value = String(category || "").toLowerCase();

  if (value.includes("seed")) return "grass";
  if (value.includes("fertilizer")) return "compost";
  if (value.includes("tool")) return "handyman";
  if (value.includes("equipment")) return "agriculture";
  if (value.includes("feed")) return "nutrition";
  if (value.includes("livestock")) return "pets";
  if (value.includes("irrigation")) return "water_drop";
  if (value.includes("chemical")) return "science";
  if (value.includes("harvest")) return "eco";

  return "inventory_2";
};

const inputClass =
  "w-full min-w-0 bg-light-surface border border-light-outline-variant rounded-md px-3.5 py-3 text-body-md text-light-on-surface placeholder:text-light-outline outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors";

// Summary statistic card
const StatCard = ({
  icon,
  label,
  value,
  description,
  primary = false,
  warning = false,
}) => (
  <div
    className={`relative overflow-hidden rounded-lg p-4 md:p-5 border ${
      primary
        ? "bg-light-primary border-light-primary text-light-on-primary"
        : "bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface"
    }`}
  >
    {primary && (
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-white/5 pointer-events-none"
      />
    )}

    <div className="relative flex items-start justify-between gap-2 mb-4">
      <p
        className={`text-body-sm font-medium ${
          primary
            ? "text-white/80"
            : "text-light-on-surface-variant"
        }`}
      >
        {label}
      </p>

      <div
        className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center shrink-0 ${
          primary
            ? "bg-white/10 text-white"
            : warning
              ? "bg-amber-50 text-amber-gold"
              : "bg-light-secondary-container text-light-primary"
        }`}
      >
        <Icon name={icon} className="text-xl" />
      </div>
    </div>

    <p
      className={`relative font-headline text-2xl md:text-3xl font-bold wrap-break-word ${
        primary
          ? "text-white"
          : warning
            ? "text-amber-gold"
            : "text-light-primary"
      }`}
    >
      {value}
    </p>

    <p
      className={`relative text-body-sm mt-1 ${
        primary
          ? "text-white/70"
          : "text-light-on-surface-variant"
      }`}
    >
      {description}
    </p>
  </div>
);

// Stock status indicator
const StockStatus = ({ quantity }) => {
  const inStock = Number(quantity) > 0;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm whitespace-nowrap ${
        inStock
          ? "bg-light-secondary-container text-light-primary"
          : "bg-light-error-container text-light-on-error-container"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          inStock
            ? "bg-light-primary-container"
            : "bg-light-error"
        }`}
      />

      {inStock ? "In stock" : "Out of stock"}
    </span>
  );
};

// Edit and delete buttons
const ItemActions = ({ item, onEdit, onDelete, disabled }) => (
  <div className="flex items-center gap-1">
    <button
      type="button"
      disabled={disabled}
      onClick={() => onEdit(item)}
      title="Edit item"
      aria-label={`Edit ${item.name}`}
      className="w-9 h-9 rounded-full flex items-center justify-center text-light-secondary hover:bg-light-secondary-container hover:text-light-primary transition-colors disabled:opacity-50"
    >
      <Icon name="edit" className="text-xl" />
    </button>

    <button
      type="button"
      disabled={disabled}
      onClick={() => onDelete(item)}
      title="Delete item"
      aria-label={`Delete ${item.name}`}
      className="w-9 h-9 rounded-full flex items-center justify-center text-light-error hover:bg-light-error-container transition-colors disabled:opacity-50"
    >
      <Icon name="delete" className="text-xl" />
    </button>
  </div>
);

// Accessible native modal
const Modal = ({ open, onClose, children, labelledBy }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] overflow-y-auto rounded-xl bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm p-0"
    >
      {children}
    </dialog>
  );
};

const InventoryDashboard = () => {
  const [inventory, setInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [stockFilter, setStockFilter] = useState("all");

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  const [isFetching, setIsFetching] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [feedback, setFeedback] = useState(null);
  const [formError, setFormError] = useState("");

  const { request } = useFetch();

  const isBusy = isFetching || isSaving || isDeleting;

  // Fetch inventory
  const fetchInventory = async () => {
    setIsFetching(true);
    setFeedback(null);

    try {
      const data = await request("/inventory/item", "GET");

      if (!Array.isArray(data?.data)) {
        throw new Error("Invalid inventory response.");
      }

      setInventory(data.data);
    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err.response?.data?.message ||
          err.message ||
          "Unable to load your inventory.",
      });
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // Automatically dismiss success feedback
  useEffect(() => {
    if (feedback?.type !== "success") return;

    const timeout = setTimeout(() => {
      setFeedback(null);
    }, 5000);

    return () => clearTimeout(timeout);
  }, [feedback]);

  // Reset form
  const resetForm = () => {
    setFormData({ ...initialFormData });
    setFormError("");
  };

  // Open add item modal
  const openAddForm = () => {
    setEditingItem(null);
    resetForm();
    setShowAddForm(true);
  };

  // Close add/edit modal
  const cancelForm = () => {
    if (isSaving) return;

    setShowAddForm(false);
    setEditingItem(null);
    resetForm();
  };

  // Start editing an existing item
  const startEdit = (item) => {
    setEditingItem(item);
    setFormError("");

    setFormData({
      name: item.name || "",
      quantity: String(item.quantity ?? ""),
      price: String(item.price ?? ""),
      unit: item.unit || "",
      category: item.category || "",
    });

    setShowAddForm(true);
  };

  // Update form field
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  // Create or update an inventory item
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSaving) return;

    setFormError("");

    if (
      !formData.name.trim() ||
      formData.quantity.trim() === "" ||
      formData.price.trim() === ""
    ) {
      setFormError("Name, quantity and price are required.");
      return;
    }

    const quantity = Number(formData.quantity);
    const price = Number(formData.price);

    if (!Number.isFinite(quantity) || quantity < 0) {
      setFormError("Enter a valid non-negative quantity.");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setFormError("Enter a valid non-negative price.");
      return;
    }

    const submitData = {
      name: formData.name.trim().toLowerCase(),
      quantity,
      price,
      unit: formData.unit.trim().toLowerCase(),
      category: formData.category.trim().toLowerCase(),
    };

    setIsSaving(true);

    try {
      if (editingItem) {
        const data = await request(
          `/inventory/item/${editingItem._id}`,
          "PATCH",
          submitData
        );

        if (!data?.data?._id) {
          throw new Error("Invalid update response.");
        }

        setInventory((previous) =>
          previous.map((item) =>
            item._id === editingItem._id
              ? data.data
              : item
          )
        );

        setFeedback({
          type: "success",
          message: "Inventory item updated successfully.",
        });
      } else {
        const data = await request(
          "/inventory/item",
          "POST",
          submitData
        );

        if (!data?.data?._id) {
          throw new Error("Invalid creation response.");
        }

        setInventory((previous) => [
          ...previous,
          data.data,
        ]);

        setFeedback({
          type: "success",
          message: "New item added to your inventory.",
        });
      }

      setShowAddForm(false);
      setEditingItem(null);
      resetForm();
    } catch (err) {
      setFormError(
        err.response?.data?.message ||
          err.message ||
          "Unable to save the inventory item."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Delete inventory item
  const deleteItem = async () => {
    if (!deleteTarget || isDeleting) return;

    setIsDeleting(true);

    try {
      await request(
        `/inventory/item/${deleteTarget._id}`,
        "DELETE"
      );

      setInventory((previous) =>
        previous.filter(
          (item) => item._id !== deleteTarget._id
        )
      );

      setDeleteTarget(null);

      setFeedback({
        type: "success",
        message: "Inventory item deleted successfully.",
      });
    } catch (err) {
      setDeleteTarget(null);

      setFeedback({
        type: "error",
        message:
          err.response?.data?.message ||
          err.message ||
          "Unable to delete the inventory item.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // Derive available categories from inventory
  const categories = [
    ...new Set(
      inventory
        .map((item) =>
          String(item.category || "").trim().toLowerCase()
        )
        .filter(Boolean)
    ),
  ].sort();

  // Summary statistics
  const totalValue = inventory.reduce(
    (sum, item) =>
      sum +
      (Number(item.quantity) || 0) *
        (Number(item.price) || 0),
    0
  );

  const outOfStockCount = inventory.filter(
    (item) => Number(item.quantity) === 0
  ).length;

  // Filter inventory
  const filteredInventory = inventory.filter((item) => {
    const query = searchTerm.trim().toLowerCase();

    const name = String(item.name || "").toLowerCase();

    const category = String(item.category || "")
      .trim()
      .toLowerCase();

    const matchesSearch =
      name.includes(query) || category.includes(query);

    const matchesCategory =
      !selectedCategory ||
      category === selectedCategory;

    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "in-stock" &&
        Number(item.quantity) > 0) ||
      (stockFilter === "out-of-stock" &&
        Number(item.quantity) === 0);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStock
    );
  });

  const hasFilters =
    searchTerm || selectedCategory || stockFilter !== "all";

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setStockFilter("all");
  };

  return (
    <main className="min-h-[calc(100dvh-5rem)] bg-light-surface font-body text-light-on-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">

        {/* Page Header */}
        <section className="mb-7 md:mb-8">

          <div className="inline-flex items-center gap-2 bg-light-secondary-container text-light-primary rounded-full px-3 py-1.5 text-label-sm mb-3">
            <Icon name="inventory_2" />
            Farm Management
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">

            <div>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg">
                Farm{" "}
                <span className="text-light-primary-container">
                  Inventory
                </span>
              </h1>

              <p className="text-body-md text-light-on-surface-variant mt-2">
                Keep track of your farm supplies, equipment
                and stock levels in one place.
              </p>
            </div>

            <button
              type="button"
              onClick={openAddForm}
              disabled={isBusy}
              className="inline-flex self-start sm:self-auto items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-primary-container transition-colors shrink-0 disabled:opacity-50"
            >
              <Icon name="add" className="text-xl" />
              Add item
            </button>

          </div>
        </section>

        {/* Feedback */}
        {feedback && (
          <div
            role={feedback.type === "error" ? "alert" : "status"}
            className={`flex items-center gap-3 rounded-lg p-4 mb-6 ${
              feedback.type === "success"
                ? "bg-light-secondary-container text-light-primary"
                : "bg-light-error-container text-light-on-error-container"
            }`}
          >
            <Icon
              name={
                feedback.type === "success"
                  ? "check_circle"
                  : "error"
              }
              className="text-xl shrink-0"
            />

            <p className="flex-1 text-body-sm">
              {feedback.message}
            </p>

            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setFeedback(null)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5"
            >
              <Icon name="close" />
            </button>
          </div>
        )}

        {/* Summary Cards */}
        <section className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 mb-7">

          <StatCard
            icon="account_balance_wallet"
            label="Total inventory value"
            value={
              isFetching
                ? "—"
                : formatCurrency(totalValue)
            }
            description="Estimated stock value"
            primary
          />

          <StatCard
            icon="inventory_2"
            label="Total items"
            value={isFetching ? "—" : inventory.length}
            description="Inventory records"
          />

          <StatCard
            icon="category"
            label="Categories"
            value={isFetching ? "—" : categories.length}
            description="Supply categories"
          />

          <StatCard
            icon="warning"
            label="Out of stock"
            value={isFetching ? "—" : outOfStockCount}
            description="Items needing restocking"
            warning
          />

        </section>

        {/* Inventory Container */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">

          {/* Inventory Header */}
          <div className="p-4 md:p-6 border-b border-light-outline-variant">

            <div className="flex items-center justify-between gap-3 mb-5">

              <div>
                <h2 className="font-headline text-headline-md text-light-primary">
                  Inventory items
                </h2>

                <p className="text-body-sm text-light-on-surface-variant mt-1">
                  Manage and monitor your farm stock.
                </p>
              </div>

              <button
                type="button"
                onClick={fetchInventory}
                disabled={isBusy}
                title="Refresh inventory"
                aria-label="Refresh inventory"
                className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container flex items-center justify-center transition-colors shrink-0 disabled:opacity-50"
              >
                <Icon
                  name="refresh"
                  className={`text-xl ${
                    isFetching ? "animate-spin" : ""
                  }`}
                />
              </button>

            </div>

            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-3">

              {/* Search */}
              <div className="relative flex-1 min-w-0">

                <Icon
                  name="search"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-light-outline text-xl pointer-events-none"
                />

                <input
                  type="search"
                  aria-label="Search inventory"
                  placeholder="Search by item name or category..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className={`${inputClass} pl-10`}
                />

              </div>

              {/* Category and Stock Filters */}
              <div className="grid grid-cols-2 lg:flex gap-2">

                <select
                  aria-label="Filter by category"
                  value={selectedCategory}
                  onChange={(e) =>
                    setSelectedCategory(e.target.value)
                  }
                  className={`${inputClass} lg:w-44 capitalize`}
                >
                  <option value="">All categories</option>

                  {categories.map((category) => (
                    <option
                      key={category}
                      value={category}
                      className="capitalize"
                    >
                      {category}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by stock availability"
                  value={stockFilter}
                  onChange={(e) =>
                    setStockFilter(e.target.value)
                  }
                  className={`${inputClass} lg:w-40`}
                >
                  <option value="all">All stock</option>
                  <option value="in-stock">In stock</option>
                  <option value="out-of-stock">
                    Out of stock
                  </option>
                </select>

              </div>

            </div>

            {/* Active Filter Feedback */}
            {hasFilters && (
              <div className="flex items-center justify-between mt-3">
                <p className="text-body-sm text-light-on-surface-variant">
                  {filteredInventory.length} matching items
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-label-sm text-light-primary hover:underline"
                >
                  <Icon name="close" />
                  Clear filters
                </button>
              </div>
            )}

          </div>

          {/* Loading State */}
          {isFetching ? (
            <div
              role="status"
              className="p-4 md:p-6 space-y-4"
            >
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 py-3 animate-pulse"
                >
                  <div className="w-11 h-11 rounded-md bg-light-surface-container-high shrink-0" />

                  <div className="flex-1 space-y-2">
                    <div className="w-2/5 h-4 rounded-full bg-light-surface-container-high" />
                    <div className="w-1/4 h-3 rounded-full bg-light-surface-container" />
                  </div>

                  <div className="w-20 h-5 rounded-full bg-light-surface-container-high" />
                </div>
              ))}

              <p className="text-center text-body-sm text-light-on-surface-variant py-3">
                Loading your inventory...
              </p>
            </div>
          ) : filteredInventory.length === 0 ? (

            /* Empty State */
            <div className="flex flex-col items-center text-center px-5 py-14 md:py-20">

              <div className="w-20 h-20 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center mb-5">
                <Icon
                  name={hasFilters ? "search_off" : "inventory_2"}
                  className="text-4xl"
                />
              </div>

              <h3 className="font-headline text-headline-md">
                {hasFilters
                  ? "No matching items"
                  : "No inventory items found"}
              </h3>

              <p className="text-body-md text-light-on-surface-variant max-w-sm mt-2 mb-5">
                {hasFilters
                  ? "Try adjusting your search or clearing your filters."
                  : "Start adding seeds, fertilizers, equipment and other farm supplies to your inventory."}
              </p>

              <button
                type="button"
                onClick={
                  hasFilters ? clearFilters : openAddForm
                }
                disabled={isBusy}
                className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-full text-label-lg hover:bg-light-primary-container transition-colors disabled:opacity-50"
              >
                <Icon name={hasFilters ? "filter_alt_off" : "add"} />

                {hasFilters
                  ? "Clear filters"
                  : "Add your first item"}
              </button>

            </div>
          ) : (
            <>

              {/* Desktop Inventory Table */}
              <div className="hidden lg:block overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="bg-light-surface-container-low text-light-on-surface-variant">

                    <tr>
                      {[
                        "Item name",
                        "Category",
                        "Quantity",
                        "Unit price",
                        "Total value",
                        "Status",
                        "Actions",
                      ].map((heading) => (
                        <th
                          key={heading}
                          scope="col"
                          className="px-4 xl:px-5 py-3.5 text-label-sm font-semibold whitespace-nowrap"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>

                  </thead>

                  <tbody className="divide-y divide-light-outline-variant">

                    {filteredInventory.map((item) => (
                      <tr
                        key={item._id}
                        className="hover:bg-light-surface-container-low transition-colors"
                      >

                        {/* Item Name */}
                        <td className="px-4 xl:px-5 py-4">
                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-md bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                              <Icon
                                name={getCategoryIcon(item.category)}
                                className="text-xl"
                              />
                            </div>

                            <div className="min-w-0">
                              <p className="text-label-lg capitalize wrap-break-word">
                                {item.name}
                              </p>

                              <p className="text-body-sm text-light-on-surface-variant">
                                {item.unit
                                  ? `Unit: ${item.unit}`
                                  : "No unit specified"}
                              </p>
                            </div>

                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-4 xl:px-5 py-4">
                          <span className="inline-flex px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant text-label-sm capitalize">
                            {item.category || "Uncategorized"}
                          </span>
                        </td>

                        {/* Quantity */}
                        <td className="px-4 xl:px-5 py-4 text-body-md whitespace-nowrap">
                          {item.quantity} {item.unit}
                        </td>

                        {/* Unit Price */}
                        <td className="px-4 xl:px-5 py-4 text-body-md whitespace-nowrap">
                          {formatCurrency(item.price)}
                        </td>

                        {/* Total Value */}
                        <td className="px-4 xl:px-5 py-4 text-label-lg text-light-primary whitespace-nowrap">
                          {formatCurrency(
                            Number(item.quantity) *
                              Number(item.price)
                          )}
                        </td>

                        {/* Stock Status */}
                        <td className="px-4 xl:px-5 py-4">
                          <StockStatus quantity={item.quantity} />
                        </td>

                        {/* Actions */}
                        <td className="px-4 xl:px-5 py-4">
                          <ItemActions
                            item={item}
                            onEdit={startEdit}
                            onDelete={setDeleteTarget}
                            disabled={isBusy}
                          />
                        </td>

                      </tr>
                    ))}

                  </tbody>
                </table>
              </div>

              {/* Mobile and Tablet Inventory Cards */}
              <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 md:p-4">

                {filteredInventory.map((item) => (
                  <article
                    key={item._id}
                    className="border border-light-outline-variant rounded-lg p-4"
                  >

                    {/* Item Header */}
                    <div className="flex items-start gap-3 mb-4">

                      <div className="w-11 h-11 rounded-md bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                        <Icon
                          name={getCategoryIcon(item.category)}
                          className="text-2xl"
                        />
                      </div>

                      <div className="flex-1 min-w-0">

                        <h3 className="font-title text-title-md capitalize wrap-break-word">
                          {item.name}
                        </h3>

                        <p className="text-body-sm text-light-on-surface-variant capitalize">
                          {item.category || "Uncategorized"}
                        </p>

                      </div>

                      <ItemActions
                        item={item}
                        onEdit={startEdit}
                        onDelete={setDeleteTarget}
                        disabled={isBusy}
                      />

                    </div>

                    {/* Stock Status */}
                    <StockStatus quantity={item.quantity} />

                    {/* Item Details */}
                    <div className="grid grid-cols-2 gap-3 mt-4">

                      <div className="bg-light-surface-container-low rounded-md p-3">

                        <p className="text-label-sm text-light-on-surface-variant mb-1">
                          Quantity
                        </p>

                        <p className="font-headline text-title-lg text-light-primary wrap-break-word">
                          {item.quantity} {item.unit}
                        </p>

                      </div>

                      <div className="bg-light-surface-container-low rounded-md p-3">

                        <p className="text-label-sm text-light-on-surface-variant mb-1">
                          Unit price
                        </p>

                        <p className="font-headline text-title-lg text-light-primary wrap-break-word">
                          {formatCurrency(item.price)}
                        </p>

                      </div>

                    </div>

                    {/* Total Value */}
                    <div className="flex items-center justify-between gap-2 pt-4 mt-4 border-t border-light-outline-variant">

                      <p className="text-body-sm text-light-on-surface-variant">
                        Total value
                      </p>

                      <p className="text-title-md font-semibold text-light-primary">
                        {formatCurrency(
                          Number(item.quantity) *
                            Number(item.price)
                        )}
                      </p>

                    </div>

                  </article>
                ))}

              </div>

              {/* Inventory Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-light-outline-variant px-4 md:px-6 py-4">

                <p className="text-body-sm text-light-on-surface-variant">
                  Showing {filteredInventory.length} of{" "}
                  {inventory.length} items
                </p>

                <div className="flex items-center gap-1.5 text-label-sm text-light-secondary">
                  <Icon name="inventory_2" />
                  Farm inventory
                </div>

              </div>

            </>
          )}

        </section>

      </div>

      {/* Add/Edit Item Modal */}
      <Modal
        open={showAddForm}
        onClose={cancelForm}
        labelledBy="inventory-form-title"
      >

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 p-5 md:p-6 border-b border-light-outline-variant">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-lg bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
              <Icon
                name={editingItem ? "edit" : "add_box"}
                className="text-2xl"
              />
            </div>

            <div>
              <h2
                id="inventory-form-title"
                className="font-headline text-headline-md text-light-primary"
              >
                {editingItem ? "Edit item" : "Add new item"}
              </h2>

              <p className="text-body-sm text-light-on-surface-variant">
                {editingItem
                  ? "Update your inventory item details."
                  : "Register a new item in your farm inventory."}
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={cancelForm}
            disabled={isSaving}
            aria-label="Close form"
            className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container transition-colors shrink-0"
          >
            <Icon name="close" />
          </button>

        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit}>

          <div className="p-5 md:p-6 space-y-4">

            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2 bg-light-error-container text-light-on-error-container rounded-md p-3 text-body-sm"
              >
                <Icon name="error" className="shrink-0" />
                <p>{formError}</p>
              </div>
            )}

            {/* Item Name */}
            <div>
              <label
                htmlFor="inventory-name"
                className="block text-label-lg mb-2"
              >
                Item name{" "}
                <span className="text-light-error">*</span>
              </label>

              <input
                id="inventory-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Maize seeds"
                className={inputClass}
                required
              />
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="inventory-category"
                className="block text-label-lg mb-2"
              >
                Category
              </label>

              <input
                id="inventory-category"
                name="category"
                type="text"
                list="inventory-categories"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Seeds"
                className={inputClass}
              />

              <datalist id="inventory-categories">
                {[
                  ...new Set([
                    ...categories,
                    "seeds",
                    "fertilizers",
                    "tools",
                    "equipment",
                    "livestock",
                    "feed",
                    "irrigation",
                    "harvest",
                    "other",
                  ]),
                ].map((category) => (
                  <option key={category} value={category} />
                ))}
              </datalist>
            </div>

            {/* Quantity and Unit */}
            <div className="grid grid-cols-2 gap-3">

              <div>
                <label
                  htmlFor="inventory-quantity"
                  className="block text-label-lg mb-2"
                >
                  Quantity{" "}
                  <span className="text-light-error">*</span>
                </label>

                <input
                  id="inventory-quantity"
                  name="quantity"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="0"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="inventory-unit"
                  className="block text-label-lg mb-2"
                >
                  Unit
                </label>

                <input
                  id="inventory-unit"
                  name="unit"
                  type="text"
                  list="inventory-units"
                  value={formData.unit}
                  onChange={handleChange}
                  placeholder="e.g. kg"
                  className={inputClass}
                />

                <datalist id="inventory-units">
                  {[
                    "kg",
                    "g",
                    "litres",
                    "ml",
                    "bags",
                    "pieces",
                    "bottles",
                    "tonnes",
                    "crates",
                  ].map((unit) => (
                    <option key={unit} value={unit} />
                  ))}
                </datalist>
              </div>

            </div>

            {/* Price */}
            <div>
              <label
                htmlFor="inventory-price"
                className="block text-label-lg mb-2"
              >
                Price per unit{" "}
                <span className="text-light-error">*</span>
              </label>

              <div className="relative">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-light-secondary font-semibold">
                  ₦
                </span>

                <input
                  id="inventory-price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  className={`${inputClass} pl-9`}
                  required
                />

              </div>
            </div>

            {/* Calculated Total */}
            <div className="flex items-center justify-between gap-3 rounded-lg bg-light-secondary-container p-4">

              <div>
                <p className="text-label-lg text-light-primary">
                  Estimated total value
                </p>

                <p className="text-body-sm text-light-secondary">
                  Quantity × unit price
                </p>
              </div>

              <p className="font-headline text-headline-md text-light-primary wrap-break-word">
                {formatCurrency(
                  Number(formData.quantity) *
                    Number(formData.price)
                )}
              </p>

            </div>

          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 p-5 md:p-6 border-t border-light-outline-variant bg-light-surface-container-low">

            <button
              type="button"
              onClick={cancelForm}
              disabled={isSaving}
              className="px-5 py-2.5 rounded-full border border-light-outline-variant text-light-on-surface-variant text-label-lg hover:bg-light-surface-container transition-colors disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-label-lg hover:bg-light-primary-container transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon
                name={isSaving ? "progress_activity" : "check"}
                className={isSaving ? "animate-spin" : ""}
              />

              {isSaving
                ? "Saving..."
                : editingItem
                  ? "Save changes"
                  : "Add item"}
            </button>

          </div>

        </form>

      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => {
          if (!isDeleting) setDeleteTarget(null);
        }}
        labelledBy="delete-item-title"
      >

        <div className="p-6">

          <div className="w-14 h-14 rounded-full bg-light-error-container text-light-error flex items-center justify-center mb-4">
            <Icon name="delete" className="text-3xl" />
          </div>

          <h2
            id="delete-item-title"
            className="font-headline text-headline-md mb-2"
          >
            Delete inventory item?
          </h2>

          <p className="text-body-md text-light-on-surface-variant">
            Are you sure you want to delete{" "}
            <strong className="capitalize text-light-on-surface">
              {deleteTarget?.name}
            </strong>{" "}
            from your farm inventory? This action cannot be
            undone.
          </p>

          <div className="flex items-center justify-end gap-3 mt-6">

            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              disabled={isDeleting}
              className="px-5 py-2.5 rounded-full border border-light-outline-variant text-label-lg text-light-on-surface-variant hover:bg-light-surface-container transition-colors disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={deleteItem}
              disabled={isDeleting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-error text-light-on-error text-label-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              <Icon
                name={
                  isDeleting ? "progress_activity" : "delete"
                }
                className={isDeleting ? "animate-spin" : ""}
              />

              {isDeleting ? "Deleting..." : "Delete item"}
            </button>

          </div>

        </div>

      </Modal>

    </main>
  );
};

export default InventoryDashboard;
