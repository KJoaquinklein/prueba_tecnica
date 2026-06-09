export interface ItemProps {
    userId?: number;
    id: number;
    title: string;
    completed: boolean;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
    itemEditing?: number;
    onSave?: (id: number, newTitle: string) => void;
    cancelEdit?: () => void;
    onCheck?: (id: number) => void;
}

export interface ListProps {
    list: ItemProps[];
    onSave: (id: number, newTitle: string) => void;
    onCheck: (id: number) => void;
    onDelete: (id: number) => void;
    newItem: boolean;
    toggleCreate: () => void;
    onCreate: (text: string) => void;
}

export interface NewItemProps {
    onCreate: (text: string) => void;
    cancelCreate: () => void;
}
