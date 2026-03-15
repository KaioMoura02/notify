export class NotificationStore {
	count = $state(0);
	items = $state<string[]>([]);

	add(message: string) {
		this.count += 1;
		this.items = [...this.items, message];
	}

	clear() {
		this.count = 0;
		this.items = [];
	}
}

export const notifications = new NotificationStore();
