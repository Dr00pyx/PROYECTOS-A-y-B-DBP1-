const { createApp } = Vue;

createApp({
    data() {
        return {
            
            busqueda: '',
            
            
            nuevoEstudiante: {
                nombre: '',
                nota1: 0,
                nota2: 0,
                nota3: 0
            },
            
           
            listaEstudiantes: [
                { id: 1, nombre: 'Ana Flores', nota1: 15, nota2: 14, nota3: 16, promedio: 15.0 },
                { id: 2, nombre: 'Luis Mamani', nota1: 10, nota2: 8, nota3: 11, promedio: 9.7 }
            ]
        };
    },
    
    computed: {
       
        estudiantesFiltrados() {
            const q = this.busqueda.toLowerCase().trim();
            return this.listaEstudiantes.filter(estudiante => 
                estudiante.nombre.toLowerCase().includes(q)
            );
        },
        
        
        estadisticas() {
            if (this.listaEstudiantes.length === 0) {
                return { promedioGeneral: 0, totalAprobados: 0, totalDesaprobados: 0 };
            }
            
            let sumaPromedios = 0;
            let aprobados = 0;
            let desaprobados = 0;
            
            this.listaEstudiantes.forEach(e => {
                sumaPromedios += e.promedio;
                if (e.promedio >= 11) {
                    aprobados++;
                } else {
                    desaprobados++;
                }
            });
            
            return {
                promedioGeneral: (sumaPromedios / this.listaEstudiantes.length).toFixed(1),
                totalAprobados: aprobados,
                totalDesaprobados: desaprobados
            };
        }
    },
    
    methods: {

        agregarEstudiante() {
        
            if (this.nuevoEstudiante.nombre.trim() === '') {
                alert('Por favor, ingresa el nombre del estudiante.');
                return;
            }
            
            const n1 = this.nuevoEstudiante.nota1;
            const n2 = this.nuevoEstudiante.nota2;
            const n3 = this.nuevoEstudiante.nota3;
            const promedioCalculado = Number(((n1 + n2 + n3) / 3).toFixed(1));
            
            this.listaEstudiantes.push({
                id: Date.now(), 
                nombre: this.nuevoEstudiante.nombre,
                nota1: n1,
                nota2: n2,
                nota3: n3,
                promedio: promedioCalculado
            });
            
            this.nuevoEstudiante.nombre = '';
            this.nuevoEstudiante.nota1 = 0;
            this.nuevoEstudiante.nota2 = 0;
            this.nuevoEstudiante.nota3 = 0;
        },
        
        eliminarEstudiante(idBuscar) {
           
            const indice = this.listaEstudiantes.findIndex(e => e.id === idBuscar);
            if (indice !== -1) {
                this.listaEstudiantes.splice(indice, 1);
            }
        }
    }
}).mount('#app'); 