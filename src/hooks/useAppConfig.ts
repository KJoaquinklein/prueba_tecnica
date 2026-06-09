import { useEffect, useState } from "react";
import type { ItemProps } from "../components/interfaces";

export const app_config = () => {
    const [list, setList] = useState<ItemProps[]>([]);
    const [filter, setFilter] = useState<"all" | "completed" | "pending">("all");
    const [newItem, setNewItem] = useState<boolean>(false);
    const [loader, setLoader] = useState<boolean>(false);

    const fetchData = () => {
        fetch("https://jsonplaceholder.typicode.com/todos")
            .then((response) => response.json())
            .then((json) => setList(json));
    };

    useEffect(() => {
        fetchData();
    }, []);

    //! para un uso mas realista, guardamos los datos de manera local y simulamos la respuesta del servidor, ya que jsonplaceholder no guarda los cambios realizados

    const handleEdit = (id: number, newTitle: string) => {
        setLoader(true);
        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title: newTitle }),
        })
            .then((response) => response.json())
            .then((json) => {
                setLoader(false);
                setList((prev) => prev.map((item) => (item.id === id ? { ...item, title: newTitle } : item)));
            })
            .catch((error) => {
                console.error("Error al actualizar la tarea:", error);
                alert("Error al actualizar la tarea. Por favor, inténtalo de nuevo.");
            });
    };

    const handleCheck = (id: number) => {
        setLoader(true);
        const item = list.find((item) => item.id === id);
        if (!item) return;

        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ completed: !item.completed }),
        })
            .then((response) => response.json())
            .then((json) => {
                setLoader(false);
                setList((prev) =>
                    prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
                );
            })
            .catch((error) => {
                console.error("Error al actualizar la tarea:", error);
                alert("Error al actualizar la tarea. Por favor, inténtalo de nuevo.");
            });
    };

    const handleDelete = (id: number) => {
        setLoader(true);
        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: "DELETE",
        })
            .then((response) => {
                if (response.ok) {
                    setLoader(false);
                    setList((prev) => prev.filter((item) => item.id !== id));
                } else {
                    console.error("Error al eliminar la tarea:", response.statusText);
                }
            })
            .catch((error) => {
                console.error("Error al eliminar la tarea:", error);
                alert("Error al eliminar la tarea. Por favor, inténtalo de nuevo.");
            });
    };

    //filtrar por completado / pendiente
    const handleFilter = (filter: "completed" | "pending" | "all") => {
        setFilter(filter);
    };

    const filteredList = list.filter((item) => {
        if (filter === "completed") return item.completed;
        if (filter === "pending") return !item.completed;
        return true;
    });

    const toggleCreate = () => {
        setNewItem(!newItem);
    };

    const handleCreate = (text: string) => {
        setLoader(true);
        fetch("https://jsonplaceholder.typicode.com/todos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title: text, completed: false, userId: 1 }),
        })
            .then((response) => response.json())
            .then((json) => {
                setLoader(false);
                setList((prev) => [{ ...json, id: prev.length + 1 }, ...prev]);
                setNewItem(false);
            })
            .catch((error) => {
                console.error("Error al crear la tarea:", error);
                alert("Error al crear la tarea. Por favor, inténtalo de nuevo.");
            });
    };

    return {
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
    };
};
