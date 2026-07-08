export const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

export const adminToken = () => {
    const data = JSON.parse(localStorage.getItem('adminInfo'))
    return data.token;
}

export const userToken = () => {
    const raw = localStorage.getItem('userInfo');
    if (!raw) return null;

    try {
        return JSON.parse(raw)?.token || null;
    } catch {
        return null;
    }
};

export const STRIPE_PUBLIC_KEY = import.meta.env.VITE_STRIPE_PUBLIC_KEY || ''

