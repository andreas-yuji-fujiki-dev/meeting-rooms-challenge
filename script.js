/*
  CONTEXTO:
    Dada uma lista de intervalos representando reuniões `[start, end]`, retorne o número mínimo de salas necessárias para acomodar todas sem conflitos

  REGRAS:
    1. Intervalos são semi abertos (se uma reunião termina as 10, outra pode se iniciar na mesma sala e no mesmo horário).
    2. A lista pode estar fora de ordem.
*/

import readline from 'readline';

const readlineTool = readline.createInterface({
  input: process.stdin,
  output: process.stdout 
});

readlineTool.question(
  'informe um array no formato [[start,end], ...]:\n', 
  (userInput) => {

    let userArrayInput;

    // parse json do input
    try {
      userArrayInput = JSON.parse(userInput);
    } catch {
      console.log('JSON inválido. Informe nesse formato: [[0,30],[5,10],[15,20]]');
      readlineTool.close();
      return;
    }

    // validar array principal
    if (!Array.isArray(userArrayInput)) {
      console.log('você precisa informar um array.');
      readlineTool.close();
      return;
    }

    // validando estrutura interna
    for (const item of userArrayInput) {
      if (!Array.isArray(item)) {
        console.log('cada item deve ser um array [start, end]');
        readlineTool.close();
        return;
      }

      if (item.length !== 2) {
        console.log('cada reunião deve ter exatamente 2 valores');
        readlineTool.close();
        return;
      }

      const [start, end] = item;

      if (
        typeof start !== 'number' ||
        typeof end !== 'number' ||
        !Number.isInteger(start) ||
        !Number.isInteger(end)
      ) {
        console.log('valores devem ser números inteiros');
        readlineTool.close();
        return;
      }

      if (start > end) {
        console.log('start não pode ser maior que end');
        readlineTool.close();
        return;
      }
    }

    // lógica da quantidade de salas de reunião
    function minMeetingRooms(intervals) {
      if (intervals.length === 0) return 0;

      // separando e ordenando o array de intervalos
      const starts = intervals.map(i => i[0]).sort((a, b) => a - b);
      const ends = intervals.map(i => i[1]).sort((a, b) => a - b);

      let rooms = 0;
      let endPointer = 0;

      for (let i = 0; i < starts.length; i++) {
        if (starts[i] < ends[endPointer]) {
          // precisa de nova sala
          rooms++;
        } else {
          // reutiliza sala
          endPointer++;
        }
      }

      return rooms;
    }

    const result = minMeetingRooms(userArrayInput);
    console.log(`Salas necessárias: ${result}`);

    readlineTool.close();
  }
);