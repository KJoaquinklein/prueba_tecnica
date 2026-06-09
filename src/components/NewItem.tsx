import { useState } from "react";
import type { NewItemProps } from "./interfaces";

const NewItem = ({ onCreate, cancelCreate }: NewItemProps) => {
    const [value, setValue] = useState<string>("");

    return (
        <div className="flex items-center gap-3 p-3 rounded-xl border border-green-600">
            <input
                type="text"
                value={value}
                className="flex-1 p-1 border border-gray-300 rounded"
                onChange={(e) => setValue(e.target.value)}
            />

            <div className="flex gap-1">
                <button
                    onClick={() => onCreate(value)}
                    title="Guardar"
                    className="p-1 rounded hover:bg-gray-100 cursor-pointer"
                >
                    ✅
                </button>
                <button
                    onClick={cancelCreate}
                    title="Cancelar"
                    className="p-1 rounded hover:bg-gray-100 cursor-pointer"
                >
                    ❌
                </button>
            </div>
        </div>
    );
};

export default NewItem;
