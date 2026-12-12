// ===== Minigiochi di alcuni reperti dell'atrio =====
DIGS.h_bifacciale=["🪨","Hai liberato l'amigdala di selce, scheggiata con cura da entrambi i lati!"];
Object.assign(INTRUSI,{h_gatto:{t:"Scova l'intruso: l'Antico Egitto",rounds:[
 [["Piramide","Faraone","Mummia","Colosseo"],"Il Colosseo è a Roma: piramidi, faraoni e mummie sono dell'Antico Egitto."],
 [["Gatto","Coccodrillo","Ibis","Canguro"],"Il canguro vive in Australia: gatti, coccodrilli e ibis erano animali sacri per gli Egizi."],
 [["Bastet","Anubi","Horus","Zeus"],"Zeus è un dio greco: Bastet, Anubi e Horus sono dei egizi."]]}});
ORDERS.h_alfabeto={t:"Metti in ordine il viaggio dell'alfabeto",items:["I Fenici scrivono con 22 lettere, solo consonanti","I Greci copiano l'alfabeto e aggiungono le vocali","Dall'alfabeto greco nasce quello latino","Oggi tu scrivi con l'alfabeto latino"]};
DIFFS.h_anfora={t:"Trova le differenze: la bottega del vasaio di Atene",a:["🏺","🖌️","🔥","🏺","🏛️","🖌️","🦉","🏺","🔥","🏛️","🏺","🖌️","🦉","🔥","🏺","🏛️"],d:[[1,"🖍️"],[6,"🐔"],[9,"🏠"],[14,"🍯"]],ex:"Ad Atene i vasai modellavano l'argilla, la dipingevano e la cuocevano nel forno. La civetta era l'animale di Atena, la dea protettrice della città."};
MG.h_bifacciale=["dig"];MG.h_gatto=["intruso"];MG.h_alfabeto=["order"];MG.h_anfora=["diff"];
Object.assign(UQ,{
 h_bifacciale:[`Per quanto tempo i nostri antenati fabbricarono strumenti come l'amigdala?`,`Per più di un milione di anni`,[`Per dieci anni`,`Per un secolo`,`Solo nel Medioevo`]],
 h_gatto:[`Quale dea egizia aveva la testa di gatta?`,`Bastet`,[`Atena`,`Ishtar`,`Venere`]],
 h_alfabeto:[`Quante lettere aveva l'alfabeto dei Fenici?`,`22, tutte consonanti`,[`5, tutte vocali`,`Più di 600`,`100 disegni`]],
 h_anfora:[`Che cosa inventarono i vasai di Atene verso il 530 a.C.?`,`Le figure rosse`,[`Le figure blu`,`Il mosaico`,`La porcellana`]]
});
