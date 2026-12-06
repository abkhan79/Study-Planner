export class LocalStorageAdapter {
    constructor(key = 'assignments') {
        this.key = key;
    }

    load() {
        try {
            const raw = localStorage.getItem(this.key);
            return raw ? JSON.parse(raw) : [];
        } catch (error) {
            console.error('Failed to parse assignments from localStorage:', error);
            return [];
        }
    }

    save(items) {
        localStorage.setItem(this.key, JSON.stringify(items));
    }
}
