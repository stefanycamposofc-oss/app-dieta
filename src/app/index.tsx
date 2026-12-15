import { StyleSheet, Text, View } from "react-native";

export default function Inicio() {
  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Olá, Stefany</Text>
      <Text style={estilos.frase}>bora comer direitinho hoje?</Text>

      <View style={estilos.card}>
        <Text style={estilos.cardTitulo}>Calorias de hoje</Text>
        <Text style={estilos.numero}>1.420 kcal</Text>
      </View>

    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FBF4EF",
    padding: 20,
    paddingTop: 60,
  },

  titulo: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2A1A24",
  },

  frase: {
    fontSize: 16,
    color: "#5C4A55",
    marginTop: 4,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#2A1A24",
    borderRadius: 24,
    padding: 16,
    marginTop: 24,
  },

  cardTitulo: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2A1A24",
  },

  numero: {
    fontSize: 40,
    fontWeight: "700",
    color: "#6E1F2F",
    marginTop: 8,
  },
});
