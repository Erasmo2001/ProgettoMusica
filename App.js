import React, {useEffect, useState} from 'react';
import {FlatList, Text, View, StyleSheet, TouchableOpacity} from 'react-native';
// importo i dati del json dopo averlo creato in assets
import musicData from './assets/music.json';  //il singolo punto indica la partenza del path

const App = () => {                         //app è il main
  const [music, setMusic] = useState([]);     
  //UseState state inizializzerà il dato (qui array) che verrà popolato dal SetMusic con elementi di tipo music

  //mostra di default tutti i piatti se il bottone equivarrà a "tutti"
  const [selectedCategory, setSelectedCategory] = useState("Tutte"); 

  useEffect(() => {
    //useEffect è la http request, solo che qui non la facciamo a un’API ma al json
    console.log(musicData);
    setMusic(musicData);    
  }, []);    //con il setMusic diciamo che vogliamo solo i dati all'interno di un array
  

  const getFilteredMusic = () => {     //metodo che restituirà il music con filtri applicati o quello di default con 'tutti'
    if (selectedCategory === "Tutte") {
      return music;                    //se la categoria tutti è selezionata, restituisci il music intero
    }                                 //altrimenti restituisci gli elementi del mmusic la cui categoria è uguale a quella selezionata dal button
    return music.filter(item => item.genere === selectedCategory);  //anche questo è un foreach
  };

  const renderMusicItem = ({item}) => (  //gli item sono gli oggetti all'interno dell'array
    //questi comandi analizzeranno gli elementi dell'array mostrandoli tutti, è un foreach
    <View style = {styles.itemContainer}>       
      <Text style = {styles.nome}>{item.nome}</Text>
      <Text style = {styles.anno}>{item.anno}</Text>
      <Text style = {styles.autore}>cantante : {item.autore}</Text>
    </View>    //le view sono i div
  );

  const renderGenereButton = (genere) => (  //funzione che prende come parametro una categoria e restituisce un button
    //Quando l’utente preme il bottone, esegue un’azione, qui cambia trasparenza
    //Ogni elemento in una lista in React deve avere una chiave unica con cui scorrere/cercare
    <TouchableOpacity  
      key={genere}     //qui la chiave è la categoria stessa
      style={[           //si passa un array di stili. In React Native si possono combinare più stili così.
        styles.button,
        selectedCategory === genere ? styles.selectedButton : null     //se la categoria corrente è quella selezionata, aggiunge uno stile speciale (per evidenziare il bottone attivo).
      ]}                                                                 
      onPress = {() => setSelectedCategory(genere)}    
    >
      <Text style={styles.buttonText}>{genere}</Text>
    </TouchableOpacity>
  );

  return (   //nel return va messa ogni cosa che vorremo mostrata a schermo 
    
    //contenitori per gli elementi della pagina e per i bottoni
    //per ogni genere, grazie al comando map, si crea un bottone con la funzione RenderGenereButton
    <View style = {styles.container}>   
      <View style={styles.buttonContainer}>
        {["Tutte", "rap", "trap", "pop", "indie"].map(renderGenereButton)}
      </View>
      <FlatList   
        data = {getFilteredMusic()}   //la FlatList riceve i dati (music filtrato oppure intero)
        keyExtractor={(item) => item.id.toString()}   //il keyExtractor indica per quale parametro cercare (id) i vari elementi
        renderItem={renderMusicItem}  //renderMusicItem è la funzione usata per dare gli elementi da mostrare
      />
    </View>
    //la FlatList aiuta a ordinare una serie di elementi che vengono mostrati
    //music è l'origine dei dati
  );
};
export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
    marginTop: 30,
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },

  button: {
    backgroundColor: "#ccc",
    padding: 8,
    borderRadius: 6,
  },

  selectedButton: {
    backgroundColor: "#4CAF50",
  },

  buttonText: {
    color: "#000",
    fontWeight: "bold",
  },

  itemContainer: {
    padding: 12,
    marginVertical: 6,
    backgroundColor: "#eee",
    borderRadius: 6,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
  },

  description: {
    fontSize: 14,
    color: "#555",
  },

  price: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
  },
});
