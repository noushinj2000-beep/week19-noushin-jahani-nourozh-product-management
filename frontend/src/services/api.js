const API_URL = import.meta.env.VITE_API_URL;

// دریافت محصولات
export async function getProducts() {
  const response = await fetch(`${API_URL}/products.php`, {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "خطا در دریافت محصولات");
  }

  return data;
}

// ثبت محصول
export async function createProduct(product) {
  const response = await fetch(`${API_URL}/products.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(product),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "خطا در ثبت محصول");
  }

  return data;
}

// ویرایش محصول
export async function updateProduct(product) {
  const response = await fetch(`${API_URL}/products.php`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(product),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "خطا در ویرایش محصول");
  }

  return data;
}

// حذف محصول
export async function deleteProduct(id) {
  const response = await fetch(`${API_URL}/products.php`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ id }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "خطا در حذف محصول");
  }

  return data;
}

// ثبت‌نام
export async function registerUser(userData) {
  const response = await fetch(`${API_URL}/register.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "خطا در ثبت‌نام");
  }

  return data;
}

// ورود
export async function loginUser(userData) {
  const response = await fetch(`${API_URL}/login.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "خطا در ورود");
  }

  return data;
}

// بررسی ورود
export async function checkAuth() {
  const response = await fetch(`${API_URL}/checkAuth.php`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "احراز هویت انجام نشد.");
  }

  return data;
}

// خروج
export async function logoutUser() {
  const response = await fetch(`${API_URL}/logout.php`, {
    method: "POST",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "خطا در خروج از حساب");
  }

  return data;
}