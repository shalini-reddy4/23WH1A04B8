const notification = [
  { id: 1, 
    title: "Placement Drive", 
    type: "placement", 
    read: false 
},
  { id: 2, 
    title: "fest", 
    type: "event",
    read: false 
},
  { id: 3, 
    title: "Exams", 
    type: "exam", 
    read: false
 },
  { id: 4, 
    title: "NPTL", 
    type: "general", 
    read: true 
  },{ id: 5, 
    title: "Mock interview", 
    type: "placement", 
    read: false
 },{ id: 6, 
    title: "Session", 
    type: "general", 
    read: false
 },{ id: 7, 
    title: "Kabbadi", 
    type: "event", 
    read: false
 }
];

const weights = {
  placement: 100,
  exam: 80,
  event: 50,
  general: 20
};

function getNot(notification, n) {
  const store = notification
    .filter(i => !i.read)
    .map(it => ({
      ...it,
      prio: weights[it.type] || 0
    }));

  store.sort(
    (a, b) => b.prio- a.prio
  );

  return store.slice(0, n);
}

const t = getNot(notification, 5);

console.log(t);