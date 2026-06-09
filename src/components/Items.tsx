import Item from "./Item";
import NewItem from "./NewItem";
import { useState } from "react";
import type { ListProps } from "./interfaces";

const Items = ({ list, onSave, onCheck, onDelete, newItem, toggleCreate, onCreate }: ListProps) => {
    const [itemEditing, setItemEditing] = useState<number>(null);

    return (
        <div className="space-y-2">
            {newItem && <NewItem onCreate={onCreate} cancelCreate={toggleCreate} />}

            {list.map((item) => (
                <Item
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    completed={item.completed}
                    onDelete={onDelete}
                    itemEditing={itemEditing}
                    onEdit={setItemEditing}
                    onSave={(id, title) => {
                        onSave(id, title);
                        setItemEditing(null);
                    }}
                    cancelEdit={() => setItemEditing(null)}
                    onCheck={onCheck}
                />
            ))}
        </div>
    );
};

export default Items;
