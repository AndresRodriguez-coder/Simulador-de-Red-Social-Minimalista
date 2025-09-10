class Usuario{
    private id: number
    public nombre: string
    public password: string
    public descripcion: string
    public fecha_creacion: string

    constructor(id: number, nombre: string, password: string, descripcion: string, fecha_creacion: string){
        this.id = id
        this.nombre = nombre
        this.password = password
        this.descripcion = descripcion
        this.fecha_creacion = fecha_creacion
    }
}

class Publicacion{
    private id_public: number 
    public autor: Usuario
    public contenido: string
    public fecha_publicacion: string
    public num_likes: number

    constructor(id_public: number, autor: Usuario, contenido: string, fecha_publicacion: string, num_likes: number){
        this.id_public = id_public
        this.autor = autor
        this.contenido = contenido
        this.fecha_publicacion = fecha_publicacion
        this.num_likes = num_likes
    }

     darLike(){
        this.num_likes++

    }

}

class Comentario{
    private id: number
    public post: Publicacion
    public autor: Usuario
    public contenido: string
    public fecha_comentario: string

    constructor(id: number, post: Publicacion, autor: Usuario, contenido: string, fecha_comentario: string){
        this.id = id
        this.post = post 
        this.autor = autor
        this.contenido = contenido
        this.fecha_comentario = fecha_comentario
    }
}

const usuario1 = new Usuario(1, "Andrés", "1234", "Soy agricultor", "2025-09-09")
const post1 = new Publicacion(101, usuario1, "Primera publicación", "2025-09-09", 0)
const comentario1 = new Comentario(1, post1, usuario1, "Buen post", "2025-09-09")

post1.darLike()
post1.darLike()
post1.darLike()


console.log(`${post1.autor.nombre} publicó: "${post1.contenido}"`)
console.log(`Likes: ${post1.num_likes}`)
console.log(`Comentario de ${comentario1.autor.nombre}: "${comentario1.contenido}"
publicación: ${comentario1.post.contenido}`)