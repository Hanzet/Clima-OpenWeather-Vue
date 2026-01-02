import { ref, computed } from "vue";
import axios from "axios";

export default function useClima() {
  const clima = ref({});
  const cargando = ref(false);
  const error = ref('');

  const obtenerClima = async ({ ciudad, pais }) => {
    // Importar la Api Key
    const key = import.meta.env.VITE_API_KEY;
    cargando.value = true;
    clima.value = {}; // Reiniciar el objeto clima antes de hacer una nueva petición, importante para el loading no se desubique
    error.value = ''; // Reiniciar el error antes de una nueva petición

    // Obtener la lat, lng
    try {
      const url = `http://api.openweathermap.org/geo/1.0/direct?q=${ciudad},${pais}&limit=1&appid=${key}`;
      const { data } = await axios(url);
      const { lat, lon } = data[0];

      // Obtener el clima con lat, lng
      const urlClima = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}`;
      const { data: resultado } = await axios(urlClima);
      clima.value = resultado; // Asignar el resultado a la ref clima
    } catch (error) {
      error.value = 'Ciudad no encontrada';
    } finally {
      cargando.value = false;
    }
  };

  // Usamos un computed con el fin de evaluar si el objeto clima está vacío
  const mostrarClima = computed(() => {
    return Object.values(clima.value).length > 0;
  });

  const formatearTemperatura = (temperatura) => parseInt(temperatura - 273.15);

  return {
    obtenerClima,
    clima,
    mostrarClima,
    formatearTemperatura,
    cargando,
    error
  };
}
