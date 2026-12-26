/* math-mock3-data.js — Math Mock 3: оригинальные задачи в формате Digital SAT, 2 × 22.
   Не материалы College Board.
   d: раздел · t: mc | spr · q: условие (HTML + KaTeX) · o: варианты · a: индекс верного · acc: ответы для поля · e: разбор */
const MODULE1 = [
 { d:'alg', t:'mc', a:1,
   q:String.raw`\[\frac x4+3=10\] What value of \(x\) is the solution to the given equation?`,
   o:['7', '28', '37', '52'],
   e:String.raw`\(\frac x4=7\Rightarrow x=28\).<p>Ловушка 37: сначала умножить 10 на 4 и вычесть 3 (\(40-3\)). Число 3 тоже нужно умножать на 4.</p>` },

 { d:'adv', t:'mc', a:0,
   q:String.raw`Which expression is equivalent to \(5x(2x-3)+4x\)?`,
   o:[String.raw`\(10x^2-11x\)`, String.raw`\(7x^2-11x\)`, String.raw`\(10x^2+x\)`, String.raw`\(10x^2-19x\)`],
   e:String.raw`\(5x\cdot2x-5x\cdot3+4x=10x^2-15x+4x=10x^2-11x\).<p>Ловушка \(10x^2+x\): умножить на \(5x\) только первое слагаемое, а от \(4x\) отнять \(3x\).</p>` },

 { d:'psda', t:'mc', a:1,
   q:'On a map, 2 centimeters represents an actual distance of 15 kilometers. What actual distance, in kilometers, is represented by 7 centimeters on the map?',
   o:['30', '52.5', '105', '210'],
   e:String.raw`1 см — это 7.5 км, 7 см — \(7\cdot7.5=52.5\) км.<p>Ловушка 105: \(15\cdot7\), забыть, что 15 км приходится на <b>2</b> см.</p>` },

 { d:'alg', t:'mc', a:0,
   q:'<div class="figwrap"><svg class="fig" viewBox="0 0 318 278" role="img" aria-label="Graph in the coordinate plane"><g fill="none" stroke="currentColor" stroke-linejoin="round"><line x1="38" y1="238" x2="38" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="70.5" y1="238" x2="70.5" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="103" y1="238" x2="103" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="135.5" y1="238" x2="135.5" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="168" y1="238" x2="168" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="200.5" y1="238" x2="200.5" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="233" y1="238" x2="233" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="265.5" y1="238" x2="265.5" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="298" y1="238" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="238" x2="298" y2="238" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="210.5" x2="298" y2="210.5" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="183" x2="298" y2="183" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="155.5" x2="298" y2="155.5" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="128" x2="298" y2="128" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="100.5" x2="298" y2="100.5" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="73" x2="298" y2="73" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="45.5" x2="298" y2="45.5" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="18" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="238" x2="298" y2="238" stroke-width="1.6"/><line x1="38" y1="238" x2="38" y2="18" stroke-width="1.6"/><polyline points="38,18 298,238" stroke-width="2.2"/></g><text x="38" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">0</text><text x="70.5" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">1</text><text x="103" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">2</text><text x="135.5" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">3</text><text x="168" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">4</text><text x="200.5" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">5</text><text x="233" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">6</text><text x="265.5" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">7</text><text x="298" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">8</text><text x="32" y="187" text-anchor="end" style="font-size:12.5px;font-style:normal">10</text><text x="32" y="132" text-anchor="end" style="font-size:12.5px;font-style:normal">20</text><text x="32" y="77" text-anchor="end" style="font-size:12.5px;font-style:normal">30</text><text x="32" y="22" text-anchor="end" style="font-size:12.5px;font-style:normal">40</text><text x="168" y="272" text-anchor="middle" style="font-size:12.5px;font-style:normal">Number of coffees purchased</text><text transform="translate(9 128) rotate(-90)" text-anchor="middle" style="font-size:12.5px;font-style:normal">Balance ($)</text></svg></div>The graph shows the balance remaining on a gift card, in dollars, after a number of coffees are purchased. Each coffee has the same price. What is the price of one coffee?',
   o:['$5', '$8', '$35', '$40'],
   e:String.raw`Начальный баланс $40, после 8 кофе — $0. Одна чашка: \(\frac{40}{8}=5\) долларов. Это модуль наклона прямой.<p>Ловушка $40: начальный баланс. Ловушка $8: число чашек. Ловушка $35: остаток после первой чашки.</p>` },

 { d:'geo', t:'mc', a:0,
   q:'The perimeter of a rectangle is 54 inches. The width of the rectangle is 11 inches. What is the length, in inches, of the rectangle?',
   o:['16', '32', '38', '43'],
   e:String.raw`\(2(\ell+11)=54\Rightarrow\ell+11=27\Rightarrow\ell=16\).<p>Ловушка 32: сумма двух длин. Ловушка 43: вычесть ширину только один раз из всего периметра.</p>` },

 { d:'alg', t:'spr', acc:['6'],
   q:String.raw`The function \(f\) is defined by \(f(x)=-4x+30\). For what value of \(x\) does \(f(x)=6\)?`,
   e:String.raw`\(-4x+30=6\Rightarrow-4x=-24\Rightarrow x=6\).<p>Тут легко перепутать: \(f(6)=6\), но спрашивают именно \(x\), при котором значение функции равно 6.</p>` },

 { d:'adv', t:'mc', a:2,
   q:String.raw`\[(x-2)^2=49\] What is the positive solution to the given equation?`,
   o:['5', '7', '9', '51'],
   e:String.raw`\(x-2=\pm7\Rightarrow x=9\) или \(x=-5\). Положительное решение 9.<p>Ловушка 7: забыть прибавить 2. Ловушка 5: перепутать знак второго корня.</p>` },

 { d:'psda', t:'spr', acc:['13'],
   q:'What is the median of the data set 3, 8, 8, 11, 15, 20, 22, 27?',
   e:String.raw`Чисел 8, поэтому медиана — среднее четвёртого и пятого: \(\frac{11+15}{2}=13\).<p>Ловушка 14.25: это среднее всех чисел.</p>` },

 { d:'alg', t:'mc', a:3,
   q:String.raw`In the \(xy\)-plane, line \(p\) is parallel to the graph of \(y=-3x+1\) and passes through the point \((2,\ 5)\). Which equation represents line \(p\)?`,
   o:[String.raw`\(y=-3x-1\)`, String.raw`\(y=-3x+5\)`, String.raw`\(y=\frac13x+\frac{13}{3}\)`, String.raw`\(y=-3x+11\)`],
   e:String.raw`Наклон тот же, \(-3\). \(5=-3\cdot2+b\Rightarrow b=11\).<p>Ловушка \(y=\frac13x+\frac{13}{3}\): это перпендикулярная прямая через ту же точку.</p>` },

 { d:'adv', t:'mc', a:3,
   q:String.raw`An online store had 2,500 customers in its first year. The number of customers increased by 4% each year after that. Which function gives the number of customers \(t\) years after the first year?`,
   o:[String.raw`\(f(t)=2{,}500(0.04)^t\)`, String.raw`\(f(t)=2{,}500(1.4)^t\)`, String.raw`\(f(t)=2{,}500+1.04t\)`, String.raw`\(f(t)=2{,}500(1.04)^t\)`],
   e:String.raw`Рост на 4% — это умножение на \(1+0.04=1.04\) каждый год: \(f(t)=2{,}500(1.04)^t\).<p>Ловушка 1.4: это рост на 40%. Ловушка 0.04: осталось бы только 4% покупателей.</p>` },

 { d:'alg', t:'mc', a:2,
   q:String.raw`A freight elevator can carry a total of at most 1,600 kilograms. An operator with a mass of 75 kilograms rides in the elevator with \(n\) identical crates, each with a mass of 35 kilograms. Which inequality represents this situation?`,
   o:[String.raw`\(35n+75\ge1{,}600\)`, String.raw`\(75n+35\le1{,}600\)`, String.raw`\(35n+75\le1{,}600\)`, String.raw`\(35n-75\le1{,}600\)`],
   e:String.raw`Масса ящиков \(35n\), плюс оператор 75, и всё вместе не больше 1,600: \(35n+75\le1{,}600\).<p>«At most» — это «не больше», знак \(\le\). «At least» — «не меньше», знак \(\ge\).</p>` },

 { d:'geo', t:'mc', a:0,
   q:String.raw`<div class="figwrap"><svg class="fig" viewBox="0 0 368 171" style="max-width:412px" role="img" aria-label="Geometric figure"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><polygon points="334,136.9 34,34 34,136.9"/><polyline points="44,136.9 44,126.9 34,126.9" stroke-width="1.1"/></g><text x="21.2" y="154.7" text-anchor="middle" style="font-size:15px;font-style:italic">C</text><text x="350" y="148.3" text-anchor="middle" style="font-size:15px;font-style:italic">A</text><text x="27.6" y="23" text-anchor="middle" style="font-size:15px;font-style:italic">B</text><text x="14.6" y="90.5" text-anchor="middle" style="font-size:15px;font-style:normal">12</text><text x="184" y="154.9" text-anchor="middle" style="font-size:15px;font-style:normal">35</text></svg></div>In right triangle \(ABC\), what is the value of \(\sin A\)?`,
   o:[String.raw`\(\frac{12}{37}\)`, String.raw`\(\frac{12}{35}\)`, String.raw`\(\frac{35}{37}\)`, String.raw`\(\frac{35}{12}\)`],
   e:String.raw`Гипотенуза: \(\sqrt{12^2+35^2}=\sqrt{1369}=37\). Напротив угла \(A\) лежит \(BC=12\): \(\sin A=\frac{12}{37}\).<p>Ловушка \(\frac{12}{35}\): это тангенс. Ловушка \(\frac{35}{37}\): косинус.</p>` },

 { d:'adv', t:'spr', acc:['6'],
   q:String.raw`\[x^2+2x-48=0\] What is the positive solution to the given equation?`,
   e:String.raw`\((x+8)(x-6)=0\Rightarrow x=-8\) или \(x=6\). Положительное решение 6.<p>Ловушка 8: перепутать знаки корней.</p>` },

 { d:'psda', t:'mc', a:1,
   q:'The number of members of a chess club increased from 240 to 300. By what percent did the number of members increase?',
   o:['20%', '25%', '60%', '80%'],
   e:String.raw`Прирост 60 делим на <b>начальное</b> значение: \(\frac{60}{240}=0.25=25\%\).<p>Ловушка 20%: разделить на 300. Ловушка 60%: принять прирост в людях за проценты.</p>` },

 { d:'alg', t:'mc', a:3,
   q:String.raw`\[\begin{aligned}y&=3x-5\\ 2x+y&=15\end{aligned}\] The solution to the given system of equations is \((x,y)\). What is the value of \(x+y\)?`,
   o:['3', '4', '7', '11'],
   e:String.raw`Подставим \(y\): \(2x+3x-5=15\Rightarrow x=4\), \(y=7\). Сумма 11.<p>Ловушки 4 и 7: только одна координата. Ловушка 3: разность.</p>` },

 { d:'adv', t:'mc', a:2,
   q:String.raw`Which expression is equivalent to \(x^{\frac34}\), where \(x\gt0\)?`,
   o:[String.raw`\(\frac{3x}{4}\)`, String.raw`\(\sqrt[3]{x^4}\)`, String.raw`\(\sqrt[4]{x^3}\)`, String.raw`\(\sqrt{x^{12}}\)`],
   e:String.raw`Знаменатель показателя — степень корня, числитель — степень под корнем: \(x^{3/4}=\sqrt[4]{x^3}\).<p>Ловушка \(\sqrt[3]{x^4}\): это \(x^{4/3}\), числитель и знаменатель перепутаны.</p>` },

 { d:'alg', t:'spr', acc:['4.5','9/2'],
   q:'A plumber charges a fixed fee of $65 plus $48 for each hour of work. The total charge for a job was $281. How many hours did the plumber work?',
   e:String.raw`\(65+48h=281\Rightarrow48h=216\Rightarrow h=4.5\).<p>Ответ может быть не целым, округлять его нельзя.</p>` },

 { d:'psda', t:'mc', a:2,
   q:String.raw`<div class="figwrap"><svg class="fig" viewBox="0 0 318 262" role="img" aria-label="Graph in the coordinate plane"><g fill="none" stroke="currentColor" stroke-linejoin="round"><line x1="38" y1="238" x2="38" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="64" y1="238" x2="64" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="90" y1="238" x2="90" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="116" y1="238" x2="116" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="142" y1="238" x2="142" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="168" y1="238" x2="168" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="194" y1="238" x2="194" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="220" y1="238" x2="220" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="246" y1="238" x2="246" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="272" y1="238" x2="272" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="298" y1="238" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="238" x2="298" y2="238" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="210.5" x2="298" y2="210.5" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="183" x2="298" y2="183" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="155.5" x2="298" y2="155.5" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="128" x2="298" y2="128" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="100.5" x2="298" y2="100.5" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="73" x2="298" y2="73" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="45.5" x2="298" y2="45.5" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="18" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="238" x2="298" y2="238" stroke-width="1.6"/><line x1="38" y1="238" x2="38" y2="18" stroke-width="1.6"/><polyline points="38,210.5 298,45.5" stroke-width="2.2"/><circle cx="64" cy="183" r="3.4" fill="currentColor" stroke="none"/><circle cx="90" cy="185.8" r="3.4" fill="currentColor" stroke="none"/><circle cx="116" cy="150" r="3.4" fill="currentColor" stroke="none"/><circle cx="142" cy="155.5" r="3.4" fill="currentColor" stroke="none"/><circle cx="168" cy="117" r="3.4" fill="currentColor" stroke="none"/><circle cx="194" cy="122.5" r="3.4" fill="currentColor" stroke="none"/><circle cx="220" cy="84" r="3.4" fill="currentColor" stroke="none"/><circle cx="246" cy="106" r="3.4" fill="currentColor" stroke="none"/><circle cx="272" cy="51" r="3.4" fill="currentColor" stroke="none"/></g><text x="38" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">0</text><text x="90" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">2</text><text x="142" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">4</text><text x="194" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">6</text><text x="246" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">8</text><text x="298" y="254" text-anchor="middle" style="font-size:12.5px;font-style:normal">10</text><text x="32" y="187" text-anchor="end" style="font-size:12.5px;font-style:normal">10</text><text x="32" y="132" text-anchor="end" style="font-size:12.5px;font-style:normal">20</text><text x="32" y="77" text-anchor="end" style="font-size:12.5px;font-style:normal">30</text><text x="32" y="22" text-anchor="end" style="font-size:12.5px;font-style:normal">40</text><text x="308" y="242" text-anchor="middle" style="font-size:12.5px;font-style:italic">x</text><text x="38" y="12" text-anchor="middle" style="font-size:12.5px;font-style:italic">y</text></svg></div>The scatterplot shows the relationship between two variables, \(x\) and \(y\). A line of best fit is also shown. Which of the following is closest to the \(y\)-value predicted by the line of best fit when \(x=8\)?`,
   o:['19', '24', '29', '34'],
   e:String.raw`Нужна точка на <b>прямой</b>, а не точка данных. Прямая проходит через \((0,5)\) и \((5,20)\), её наклон 3. При \(x=8\): \(3\cdot8+5=29\).<p>Ловушка 24: взять саму точку данных \((8,\ 24)\), она лежит ниже прямой.</p>` },

 { d:'adv', t:'mc', a:3,
   q:String.raw`The function \(h(t)=-5t^2+30t+8\) models the height, in meters, of a model rocket \(t\) seconds after it is launched. According to the model, what is the maximum height, in meters, of the rocket?`,
   o:['3', '8', '45', '53'],
   e:String.raw`Вершина при \(t=-\frac{30}{2\cdot(-5)}=3\). \(h(3)=-45+90+8=53\).<p>Ловушка 3: время, а не высота. Ловушка 45: забыть начальную высоту 8. В Desmos достаточно кликнуть на вершину.</p>` },

 { d:'geo', t:'spr', acc:['0.8','.8','4/5'],
   q:String.raw`An angle has a measure of \(144^\circ\). The measure of the angle in radians is \(k\pi\). What is the value of \(k\)?`,
   e:String.raw`\(144^\circ=144\cdot\frac{\pi}{180}=0.8\pi\), значит \(k=0.8\).<p>Ловушка 0.4: разделить на 360. Ловушка 2.51: ввести всё значение вместе с \(\pi\).</p>` },

 { d:'alg', t:'mc', a:2,
   q:String.raw`\[\begin{aligned}\frac12x+\frac13y&=7\\ ax+by&=c\end{aligned}\] In the given system of equations, \(a\), \(b\), and \(c\) are nonzero constants. If the system has infinitely many solutions, what is the value of \(\frac ab\)?`,
   o:[String.raw`\(\frac16\)`, String.raw`\(\frac23\)`, String.raw`\(\frac32\)`, String.raw`\(6\)`],
   e:String.raw`Второе уравнение должно быть первым, умноженным на число \(k\): \(a=\frac k2\), \(b=\frac k3\). Отношение не зависит от \(k\): \(\frac ab=\frac12:\frac13=\frac32\).<p>Ловушка \(\frac23\): перевернуть деление дробей. Ловушка \(\frac16\): перемножить их.</p>` },

 { d:'adv', t:'spr', acc:['5'],
   q:String.raw`\[\sqrt{6x+19}=x+2\] What is the solution to the given equation?`,
   e:String.raw`\(6x+19=x^2+4x+4\Rightarrow x^2-2x-15=0\Rightarrow x=5\) или \(x=-3\). Проверка: при \(x=5\) \(\sqrt{49}=7\) ✓. При \(x=-3\) слева 1, справа \(-1\) ✗. Ответ 5.<p>После возведения в квадрат корни всегда нужно проверять.</p>` }
];

const MODULE2 = [
 { d:'alg', t:'mc', a:2,
   q:String.raw`\[7-2(x+1)=-9\] What value of \(x\) is the solution to the given equation?`,
   o:[String.raw`\(-7\)`, String.raw`\(-2\)`, '7', '9'],
   e:String.raw`\(7-2x-2=-9\Rightarrow-2x=-14\Rightarrow x=7\).<p>Ловушка: посчитать сначала \(7-2=5\) и получить \(5(x+1)\). Умножение выполняется раньше вычитания.</p>` },

 { d:'psda', t:'mc', a:2,
   q:'A machine fills 45 bottles every 4 minutes. At this rate, how many bottles does the machine fill in 1 hour?',
   o:['180', '240', '675', '2,700'],
   e:String.raw`В часе 60 минут, это 15 промежутков по 4 минуты: \(45\cdot15=675\).<p>Ловушка 2,700: \(45\cdot60\), как будто 45 бутылок наполняются за одну минуту.</p>` },

 { d:'adv', t:'mc', a:0,
   q:String.raw`Which expression is equivalent to \(12a^3b-18ab^2\)?`,
   o:[String.raw`\(6ab(2a^2-3b)\)`, String.raw`\(6a^2b(2a-3b)\)`, String.raw`\(6ab(2a^2-3)\)`, String.raw`\(6ab(2a-3b)\)`],
   e:String.raw`Общий множитель \(6ab\): \(12a^3b=6ab\cdot2a^2\), \(18ab^2=6ab\cdot3b\). Получаем \(6ab(2a^2-3b)\).<p>Проверь ответ, раскрыв скобки обратно.</p>` },

 { d:'geo', t:'mc', a:2,
   q:String.raw`<div class="figwrap"><svg class="fig" viewBox="0 0 205 238" style="max-width:230px" role="img" aria-label="Geometric figure"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><polygon points="102.7,34 34,204 171.4,204"/><path d="M92.2 60 A28 28 0 0 0 113.2 60" stroke-width="1.1"/><line x1="62.8" y1="116.8" x2="73.9" y2="121.2" stroke-width="1.3"/><line x1="131.5" y1="121.2" x2="142.6" y2="116.8" stroke-width="1.3"/></g><text x="102.7" y="84" text-anchor="middle" style="font-size:15px;font-style:normal">44°</text><text x="102.7" y="23" text-anchor="middle" style="font-size:15px;font-style:italic">A</text><text x="18" y="215.4" text-anchor="middle" style="font-size:15px;font-style:italic">B</text><text x="187.4" y="215.4" text-anchor="middle" style="font-size:15px;font-style:italic">C</text></svg></div>In triangle \(ABC\), \(AB=AC\). What is the measure, in degrees, of angle \(B\)?`,
   o:['44', '46', '68', '136'],
   e:String.raw`Углы при основании равны: \(\angle B=\angle C=\frac{180-44}{2}=68^\circ\).<p>Ловушка 136: сумма двух углов. Ловушка 44: решить, что все углы равны углу \(A\).</p>` },

 { d:'alg', t:'mc', a:1,
   q:String.raw`<div class="figwrap"><svg class="fig" viewBox="0 0 318 262" role="img" aria-label="Graph in the coordinate plane"><g fill="none" stroke="currentColor" stroke-linejoin="round"><line x1="38" y1="238" x2="38" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="70.5" y1="238" x2="70.5" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="103" y1="238" x2="103" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="135.5" y1="238" x2="135.5" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="168" y1="238" x2="168" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="200.5" y1="238" x2="200.5" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="233" y1="238" x2="233" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="265.5" y1="238" x2="265.5" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="298" y1="238" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="238" x2="298" y2="238" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="213.6" x2="298" y2="213.6" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="189.1" x2="298" y2="189.1" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="164.7" x2="298" y2="164.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="140.2" x2="298" y2="140.2" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="115.8" x2="298" y2="115.8" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="91.3" x2="298" y2="91.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="66.9" x2="298" y2="66.9" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="42.4" x2="298" y2="42.4" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="18" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="189.1" x2="298" y2="189.1" stroke-width="1.6"/><line x1="103" y1="238" x2="103" y2="18" stroke-width="1.6"/><polyline points="38,213.6 298,18" stroke-width="2.2"/><polyline points="103,18 249.3,238" stroke-width="2.2"/></g><text x="38" y="205.1" text-anchor="middle" style="font-size:12.5px;font-style:normal">−2</text><text x="70.5" y="205.1" text-anchor="middle" style="font-size:12.5px;font-style:normal">−1</text><text x="135.5" y="205.1" text-anchor="middle" style="font-size:12.5px;font-style:normal">1</text><text x="168" y="205.1" text-anchor="middle" style="font-size:12.5px;font-style:normal">2</text><text x="200.5" y="205.1" text-anchor="middle" style="font-size:12.5px;font-style:normal">3</text><text x="233" y="205.1" text-anchor="middle" style="font-size:12.5px;font-style:normal">4</text><text x="265.5" y="205.1" text-anchor="middle" style="font-size:12.5px;font-style:normal">5</text><text x="298" y="205.1" text-anchor="middle" style="font-size:12.5px;font-style:normal">6</text><text x="97" y="242" text-anchor="end" style="font-size:12.5px;font-style:normal">−2</text><text x="97" y="144.2" text-anchor="end" style="font-size:12.5px;font-style:normal">2</text><text x="97" y="95.3" text-anchor="end" style="font-size:12.5px;font-style:normal">4</text><text x="97" y="46.4" text-anchor="end" style="font-size:12.5px;font-style:normal">6</text><text x="308" y="193.1" text-anchor="middle" style="font-size:12.5px;font-style:italic">x</text><text x="103" y="12" text-anchor="middle" style="font-size:12.5px;font-style:italic">y</text></svg></div>The graph of a system of two linear equations is shown. What is the solution \((x,y)\) to the system?`,
   o:[String.raw`\((0,\ 1)\)`, String.raw`\((2,\ 3)\)`, String.raw`\((3,\ 2)\)`, String.raw`\((0,\ 7)\)`],
   e:String.raw`Решение системы — точка, которая лежит на обеих прямых: их пересечение \((2,\ 3)\).<p>Ловушка \((3,2)\): перепутать порядок координат. Точки \((0,1)\) и \((0,7)\) — пересечения с осью \(y\).</p>` },

 { d:'adv', t:'mc', a:3,
   q:String.raw`The function \(p\) is defined by \(p(x)=x(x+6)(2x-9)\). Which of the following is <b>NOT</b> a zero of \(p\)?`,
   o:[String.raw`\(-6\)`, '0', '4.5', '6'],
   e:String.raw`Приравняем каждый множитель к нулю: \(x=0\); \(x+6=0\Rightarrow x=-6\); \(2x-9=0\Rightarrow x=4.5\). Числа 6 среди нулей нет.<p>Ловушка: множитель \(x+6\) даёт ноль \(-6\), а не \(6\). Ещё легко забыть ноль от множителя \(x\).</p>` },

 { d:'alg', t:'spr', acc:['35'],
   q:'A shop makes 60 pounds of a nut mix from peanuts that cost $4 per pound and cashews that cost $9 per pound. The total cost of the nuts in the mix is $365. How many pounds of peanuts are in the mix?',
   e:String.raw`\(p+c=60\), \(4p+9c=365\). Подставим \(c=60-p\): \(4p+540-9p=365\Rightarrow5p=175\Rightarrow p=35\).<p>Ловушка 25: это кешью.</p>` },

 { d:'adv', t:'mc', a:0,
   q:String.raw`\[3x^2-5x+4=0\] How many distinct real solutions does the given equation have?`,
   o:['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'],
   e:String.raw`Дискриминант: \((-5)^2-4\cdot3\cdot4=25-48=-23\lt0\). Действительных решений нет.<p>В Desmos видно, что парабола целиком выше оси \(x\).</p>` },

 { d:'psda', t:'mc', a:3,
   q:'A data set consists of 12 values. Each value in the data set is increased by 7 to create a new data set. Which statement correctly describes how the mean and the standard deviation of the new data set compare to those of the original data set?',
   o:['The mean and the standard deviation both increase by 7.', 'The mean does not change, and the standard deviation increases by 7.', 'The mean increases by 84, and the standard deviation does not change.', 'The mean increases by 7, and the standard deviation does not change.'],
   e:String.raw`Все значения сдвинулись на 7, поэтому и среднее выросло на 7. Расстояния между значениями не изменились, значит и разброс (standard deviation) тот же.<p>Ловушка 84: на \(12\cdot7=84\) выросла <b>сумма</b>, а не среднее.</p>` },

 { d:'alg', t:'mc', a:1,
   q:String.raw`A container leaks water at a constant rate. At 3:00 p.m. the container held 18.5 liters of water, and at 7:00 p.m. it held 12.9 liters. Which function gives the volume of water \(W(t)\), in liters, in the container \(t\) hours after 3:00 p.m.?`,
   o:[String.raw`\(W(t)=18.5-5.6t\)`, String.raw`\(W(t)=18.5-1.4t\)`, String.raw`\(W(t)=18.5+1.4t\)`, String.raw`\(W(t)=12.9-1.4t\)`],
   e:String.raw`За 4 часа вытекло \(18.5-12.9=5.6\) л, то есть \(\frac{5.6}{4}=1.4\) л в час. В начале (\(t=0\)) было 18.5: \(W(t)=18.5-1.4t\).<p>Ловушка 5.6: это потеря за все 4 часа.</p>` },

 { d:'adv', t:'spr', acc:['72'],
   q:String.raw`The function \(f\) is defined by \(f(x)=3\cdot2^x\). What is the value of \(f(5)-f(3)\)?`,
   e:String.raw`\(f(5)=3\cdot32=96\), \(f(3)=3\cdot8=24\). Разность \(96-24=72\).<p>Ловушка 12: посчитать \(f(5-3)=f(2)\). Это разные вещи.</p>` },

 { d:'geo', t:'mc', a:0,
   q:String.raw`In the \(xy\)-plane, a circle has center \((2,\ -1)\) and passes through the point \((5,\ 3)\). Which equation represents the circle?`,
   o:[String.raw`\((x-2)^2+(y+1)^2=25\)`, String.raw`\((x-2)^2+(y+1)^2=5\)`, String.raw`\((x+2)^2+(y-1)^2=25\)`, String.raw`\((x-5)^2+(y-3)^2=25\)`],
   e:String.raw`\(r^2=(5-2)^2+(3-(-1))^2=9+16=25\). Уравнение \((x-2)^2+(y+1)^2=25\).<p>Ловушка с правой частью 5: написать радиус вместо его квадрата.</p>` },

 { d:'alg', t:'mc', a:0,
   q:String.raw`\[\begin{aligned}y&\lt-\tfrac12x+4\\ y&\gt x-2\end{aligned}\] The point \((x,\ 1)\) is a solution to the given system of inequalities in the \(xy\)-plane. Which of the following could be the value of \(x\)?`,
   o:['2', '3', '4', '6'],
   e:String.raw`Подставим \(y=1\): \(1\lt-\frac12x+4\Rightarrow x\lt6\); \(1\gt x-2\Rightarrow x\lt3\). Оба выполняются при \(x\lt3\), подходит 2.<p>Ловушка 3: неравенства строгие, граница не подходит. Ловушка 4: учесть только первое неравенство.</p>` },

 { d:'adv', t:'mc', a:3,
   q:String.raw`Which expression is equivalent to \(x^2+10x+7\)?`,
   o:[String.raw`\((x+10)^2-93\)`, String.raw`\((x+5)^2+32\)`, String.raw`\((x+5)^2+7\)`, String.raw`\((x+5)^2-18\)`],
   e:String.raw`\((x+5)^2=x^2+10x+25\). Чтобы получить 7, нужно вычесть 18: \((x+5)^2-18\).<p>Ловушка \(+7\): забыть, что квадрат уже добавил 25.</p>` },

 { d:'psda', t:'spr', acc:['3.5','7/2'],
   q:String.raw`The value of a painting increased by 15% in one year and then decreased by 10% the next year. At the end of the two years, the value of the painting was \(p\%\) greater than its original value. What is the value of \(p\)?`,
   e:String.raw`\(1.15\cdot0.9=1.035\), то есть стоимость выросла на 3.5%.<p>Ловушка 5: вычесть \(15-10\). Второй процент берётся уже от увеличенной стоимости.</p>` },

 { d:'adv', t:'mc', a:0,
   q:String.raw`\[\frac{6}{x+1}=\frac x2\] What is the positive solution to the given equation?`,
   o:['3', '4', '6', '12'],
   e:String.raw`Крест-накрест: \(x(x+1)=12\Rightarrow x^2+x-12=0\Rightarrow(x-3)(x+4)=0\). Положительное решение 3.<p>Ловушка 4: потерять минус у корня \(-4\).</p>` },

 { d:'alg', t:'mc', a:1,
   q:String.raw`In the \(xy\)-plane, line \(k\) is perpendicular to the line segment with endpoints \((-2,\ 1)\) and \((6,\ 5)\) and passes through the midpoint of the segment. Which equation represents line \(k\)?`,
   o:[String.raw`\(y=\frac12x+2\)`, String.raw`\(y=-2x+7\)`, String.raw`\(y=-2x+5\)`, String.raw`\(y=2x-1\)`],
   e:String.raw`Середина: \(\left(\frac{-2+6}{2},\frac{1+5}{2}\right)=(2,\ 3)\). Наклон отрезка \(\frac{4}{8}=\frac12\), перпендикулярный наклон \(-2\). \(3=-2\cdot2+b\Rightarrow b=7\).<p>Ловушка \(y=\frac12x+2\): это прямая, на которой лежит сам отрезок.</p>` },

 { d:'geo', t:'spr', acc:['52'],
   q:'The diagonals of a rhombus have lengths 10 and 24. What is the perimeter of the rhombus?',
   e:String.raw`Диагонали ромба перпендикулярны и делят друг друга пополам. Сторона — гипотенуза треугольника с катетами 5 и 12: \(\sqrt{25+144}=13\). Периметр \(4\cdot13=52\).<p>Ловушка 104: взять целые диагонали как катеты (сторона 26).</p>` },

 { d:'adv', t:'mc', a:0,
   q:String.raw`The function \(f(t)=800(1.21)^{\frac t2}\) gives the number of trees in a nursery \(t\) years after it opened. According to the function, by what percent does the number of trees increase each year?`,
   o:['10%', '10.5%', '21%', '42%'],
   e:String.raw`\((1.21)^{t/2}=\left(\sqrt{1.21}\right)^t=(1.1)^t\). Каждый год число умножается на 1.1, рост 10%.<p>Ловушка 21%: столько прибавляется за <b>2</b> года. Ловушка 10.5%: разделить 21 пополам. Так нельзя, потому что проценты накапливаются.</p>` },

 { d:'alg', t:'spr', acc:['4'],
   q:String.raw`In the \(xy\)-plane, the graph of \(kx+2y=12\), where \(k\) is a positive constant, forms a triangle with the \(x\)-axis and the \(y\)-axis. The area of the triangle is 9 square units. What is the value of \(k\)?`,
   e:String.raw`Пересечения с осями: \(x=\frac{12}{k}\) и \(y=6\). Площадь: \(\frac12\cdot\frac{12}{k}\cdot6=\frac{36}{k}=9\Rightarrow k=4\).<p>Ловушка 8: забыть \(\frac12\) (\(\frac{72}{k}=9\)). Ловушка 3: это длина катета по оси \(x\).</p>` },

 { d:'adv', t:'mc', a:3,
   q:String.raw`\[x^2-2ax+a^2-9=0\] In the given equation, \(a\) is a constant. Which of the following is a solution to the equation?`,
   o:[String.raw`\(2a+3\)`, String.raw`\(a-9\)`, String.raw`\(a+9\)`, String.raw`\(a+3\)`],
   e:String.raw`Первые три слагаемых — полный квадрат: \((x-a)^2=9\Rightarrow x-a=\pm3\Rightarrow x=a+3\) или \(x=a-3\).<p>Ловушка \(a+9\): забыть извлечь корень. Можно подставить, например, \(a=1\): \(x^2-2x-8=0\), корни 4 и \(-2\).</p>` },

 { d:'geo', t:'mc', a:3,
   q:String.raw`Two right circular cones are similar. The height of the smaller cone is 4 inches, and the height of the larger cone is 10 inches. The volume of the smaller cone is \(24\pi\) cubic inches. What is the volume, in cubic inches, of the larger cone?`,
   o:[String.raw`\(60\pi\)`, String.raw`\(150\pi\)`, String.raw`\(240\pi\)`, String.raw`\(375\pi\)`],
   e:String.raw`Коэффициент подобия \(\frac{10}{4}=2.5\). Объёмы относятся как <b>куб</b> коэффициента: \(24\pi\cdot2.5^3=24\pi\cdot15.625=375\pi\).<p>Ловушка \(60\pi\): умножить на 2.5. Ловушка \(150\pi\): умножить на \(2.5^2\), так меняется площадь.</p>` }
];
