import { useState, useEffect } from "react";
import type { ItemProps } from "./interfaces";

const Item = ({ id, title, completed, onEdit, onDelete, itemEditing, onSave, cancelEdit, onCheck }: ItemProps) => {
    const [value, setValue] = useState<string>(title);

    useEffect(() => {
        setValue(title);
    }, [title]);

    return (
        <div
            className={`flex items-center gap-3 p-3 rounded-xl border ${
                itemEditing === id ? "border-amber-500" : "border-gray-200"
            } ${completed ? "opacity-50" : ""}`}
        >
            <input
                type="checkbox"
                checked={completed}
                onChange={() => onCheck(id)}
                className={itemEditing === id ? "hidden" : "w-4 h-4 cursor-pointer"}
            />

            {itemEditing === id ? (
                <input
                    type="text"
                    defaultValue={title}
                    className="flex-1 p-1 border border-gray-300 rounded"
                    onChange={(e) => setValue(e.target.value)}
                />
            ) : (
                <span className={`flex-1 text-sm ${completed ? "line-through text-gray-400" : "text-gray-800"}`}>
                    {title}
                </span>
            )}
            {/* <span className={`flex-1 text-sm ${completed ? "line-through text-gray-400" : "text-gray-800"}`}>
                {title}
            </span> */}

            {itemEditing === id ? (
                <div className="flex gap-1">
                    <button
                        onClick={() => onSave(id, value)}
                        title="Guardar"
                        className="p-1 rounded hover:bg-gray-100 cursor-pointer"
                    >
                        ✅
                    </button>
                    <button
                        onClick={cancelEdit}
                        title="Cancelar"
                        className="p-1 rounded hover:bg-gray-100 cursor-pointer"
                    >
                        ❌
                    </button>
                </div>
            ) : (
                <div className="flex gap-1">
                    {!completed ? (
                        <button
                            onClick={() => onEdit(id)}
                            title="Editar"
                            className="p-1 rounded hover:bg-gray-100 cursor-pointer"
                        >
                            ✏️
                        </button>
                    ) : null}
                    <button
                        onClick={() => onDelete(id)}
                        title="Eliminar"
                        className="p-1 rounded hover:bg-gray-100 cursor-pointer"
                    >
                        🗑️
                    </button>
                </div>
            )}
        </div>
    );
};

export default Item;
