import Items from "./components/Items";
import Loader from "./components/Loader";
import { app_config } from "./hooks/useAppConfig";

function App() {
    const {
        filteredList,
        handleEdit,
        handleCheck,
        handleDelete,
        handleFilter,
        toggleCreate,
        handleCreate,
        newItem,
        loader,
        filter,
    } = app_config();

    return (
        <div className="mx-auto w-[50%] py-10 space-y-2">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Lista de tareas 📋</h1>
                <p>Prueba técnica - Joaquín Klein</p>
            </div>

            <div className="flex justify-between">
                <div className="space-x-2">
                    <button
                        onClick={() => handleFilter("completed")}
                        className={`${
                            filter === "completed" ? "bg-blue-600 text-white" : "border-1 text-blue-600 border-blue-600"
                        } hover:bg-blue-500 px-2 py-1 rounded-xl cursor-pointer`}
                    >
                        Mostrar completados
                    </button>
                    <button
                        onClick={() => handleFilter("pending")}
                        className={`${
                            filter === "pending" ? "bg-red-600 text-white" : "border-1 text-red-600 border-red-600"
                        } hover:bg-red-500 px-2 py-1 rounded-xl cursor-pointer`}
                    >
                        Mostrar pendientes
                    </button>
                    <button
                        onClick={() => handleFilter("all")}
                        className={`${
                            filter === "all" ? "bg-green-600 text-white" : "border-1 text-green-600 border-green-600"
                        } hover:bg-green-500 px-2 py-1 rounded-xl cursor-pointer`}
                    >
                        Todos
                    </button>
                </div>

                <button
                    onClick={toggleCreate}
                    className="bg-green-600 hover:bg-green-500 text-white px-2 py-1 rounded-xl cursor-pointer"
                >
                    Sumar tarea
                </button>
            </div>

            <Items
                list={filteredList}
                onSave={handleEdit}
                onCheck={handleCheck}
                onDelete={handleDelete}
                newItem={newItem}
                toggleCreate={toggleCreate}
                onCreate={handleCreate}
            />

            {loader && <Loader />}
        </div>
    );
}

export default App;
