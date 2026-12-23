import { delay, of, partition } from 'rxjs';
//
// const observableValues = of(1, 2, 3, 4, 5, 6);
// const [evens$, odds$] = partition(observableValues, value => value % 2 === 0);
//
// odds$.subscribe(x => console.log('odds', x));
// evens$.subscribe(x => console.log('evens', x));

// Logs:
// odds 1
// odds 3
// odds 5
// evens 2
// evens 4
// evens 6

// const subscription = of(1, 2, 3, 4, 5, 6)
//     .pipe(partition(value => value % 2 === 0))

const num$ = of(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20);

num$.pipe(
  delay(5000)
).subscribe(x => console.log('num', x));



