const { createApp } = Vue;

createApp({
    data() {
        return {
           
            categoriaSeleccionada: 'Todos',
            
           
            carrito: [],
            
            
            productos: [
                { id: 1, nombre: 'Laptop Gamer', precio: 3500.00, categoria: 'Tecnología', stock: 4 },
                { id: 2, nombre: 'Mouse Inalámbrico', precio: 75.50, categoria: 'Accesorios', stock: 12 },
                { id: 3, nombre: 'Teclado Mecánico', precio: 180.00, categoria: 'Accesorios', stock: 0 }, 
                { id: 4, nombre: 'Monitor 27" 4K', precio: 1200.00, categoria: 'Tecnología', stock: 3 },
                { id: 5, nombre: 'Cafetera Eléctrica', precio: 250.00, categoria: 'Hogar', stock: 5 },
                { id: 6, nombre: 'Lámpara de Escritorio', precio: 45.00, categoria: 'Hogar', stock: 1 }
            ]
        };
    },
    
    computed: {
       
        productosFiltrados() {
            if (this.categoriaSeleccionada === 'Todos') {
                return this.productos;
            }
            return this.productos.filter(p => p.categoria === this.categoriaSeleccionada);
        },
        
        
        totalCarrito() {
            const suma = this.carrito.reduce((acumulador, item) => acumulador + item.precio, 0);
            return suma.toFixed(2);
        }
    },
    
    methods: {
        
        agregarAlCarrito(producto) {
            
            if (producto.stock > 0) {
                
                this.carrito.push({
                    id_carrito: Date.now() + Math.random(), 
                    id_original: producto.id,
                    nombre: producto.nombre,
                    precio: producto.precio
                });
                

                producto.stock--;
            }
        },
        
        quitarDelCarrito(indice) {
            const itemRemovido = this.carrito[indice];
            
           
            const productoOriginal = this.productos.find(p => p.id === itemRemovido.id_original);
            if (productoOriginal) {
                productoOriginal.stock++;
            }
            
            
            this.carrito.splice(indice, 1);
        }
    }
}).mount('#app');