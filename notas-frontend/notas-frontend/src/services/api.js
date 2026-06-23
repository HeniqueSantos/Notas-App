const API_URL = "http://localhost:8080";

export const registrar = async (nome, email, senha) => {
    const response = await fetch(`${API_URL}/auth/registrar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, senha })
    });
    return response.json();
};

export const login = async (email, senha) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
    });
    return response.json(); // agora retorna objeto, não texto
};

export const buscarNotas = async (usuarioId, token) => {
    const response = await fetch(`${API_URL}/notas/${usuarioId}`, {
        headers: { "Authorization": `Bearer ${token}` }
    });
    return response.json();
};

export const criarNota = async (titulo, conteudo, usuarioId, token) => {
    const response = await fetch(`${API_URL}/notas`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ titulo, conteudo, usuario: { id: usuarioId } })
    });
    return response.json();
};


export const editarNota = async (id, titulo, conteudo, token) => {
    const response = await fetch(`http://localhost:8080/notas/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ titulo, conteudo })
    });
    return response.json();
};