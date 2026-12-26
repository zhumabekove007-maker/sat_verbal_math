/* math-mock2-data.js — Math Mock 2: оригинальные задачи в формате Digital SAT, 2 × 22.
   Не материалы College Board.
   d: раздел · t: mc | spr · q: условие (HTML + KaTeX) · o: варианты · a: индекс верного · acc: ответы для поля · e: разбор */
const MODULE1 = [
 { d:'alg', t:'mc', a:1,
   q:String.raw`If \(6x-7=29\), what is the value of \(2x\)?`,
   o:['6', '12', '18', '36'],
   e:String.raw`\(6x=36\Rightarrow x=6\), значит \(2x=12\). Быстрее: \(2x\) — это треть от \(6x\), \(36/3=12\).<p>Ловушка 6: это \(x\), а спрашивают \(2x\).</p>` },

 { d:'psda', t:'mc', a:1,
   q:'What is 8% of 650?',
   o:['5.2', '52', '81.25', '520'],
   e:String.raw`\(0.08\cdot650=52\).<p>Ловушка 520: взять 0.8 вместо 0.08. Ловушка 81.25: разделить \(650/8\).</p>` },

 { d:'alg', t:'mc', a:0,
   q:String.raw`<div class="figwrap"><svg class="fig" viewBox="0 0 318 262" role="img" aria-label="Graph in the coordinate plane"><g fill="none" stroke="currentColor" stroke-linejoin="round"><line x1="38" y1="238" x2="38" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="64" y1="238" x2="64" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="90" y1="238" x2="90" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="116" y1="238" x2="116" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="142" y1="238" x2="142" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="168" y1="238" x2="168" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="194" y1="238" x2="194" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="220" y1="238" x2="220" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="246" y1="238" x2="246" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="272" y1="238" x2="272" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="298" y1="238" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="238" x2="298" y2="238" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="219.7" x2="298" y2="219.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="201.3" x2="298" y2="201.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="183" x2="298" y2="183" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="164.7" x2="298" y2="164.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="146.3" x2="298" y2="146.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="128" x2="298" y2="128" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="109.7" x2="298" y2="109.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="91.3" x2="298" y2="91.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="73" x2="298" y2="73" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="54.7" x2="298" y2="54.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="36.3" x2="298" y2="36.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="18" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="164.7" x2="298" y2="164.7" stroke-width="1.6"/><line x1="142" y1="238" x2="142" y2="18" stroke-width="1.6"/><polyline points="116,238 272,18" stroke-width="2.2"/></g><text x="38" y="180.7" text-anchor="middle" style="font-size:12.5px;font-style:normal">−4</text><text x="90" y="180.7" text-anchor="middle" style="font-size:12.5px;font-style:normal">−2</text><text x="194" y="180.7" text-anchor="middle" style="font-size:12.5px;font-style:normal">2</text><text x="246" y="180.7" text-anchor="middle" style="font-size:12.5px;font-style:normal">4</text><text x="298" y="180.7" text-anchor="middle" style="font-size:12.5px;font-style:normal">6</text><text x="136" y="242" text-anchor="end" style="font-size:12.5px;font-style:normal">−4</text><text x="136" y="205.3" text-anchor="end" style="font-size:12.5px;font-style:normal">−2</text><text x="136" y="132" text-anchor="end" style="font-size:12.5px;font-style:normal">2</text><text x="136" y="95.3" text-anchor="end" style="font-size:12.5px;font-style:normal">4</text><text x="136" y="58.7" text-anchor="end" style="font-size:12.5px;font-style:normal">6</text><text x="136" y="22" text-anchor="end" style="font-size:12.5px;font-style:normal">8</text><text x="308" y="168.7" text-anchor="middle" style="font-size:12.5px;font-style:italic">x</text><text x="142" y="12" text-anchor="middle" style="font-size:12.5px;font-style:italic">y</text></svg></div>Which equation represents the line shown in the \(xy\)-plane?`,
   o:[String.raw`\(y=2x-2\)`, String.raw`\(y=2x+1\)`, String.raw`\(y=-2x-2\)`, String.raw`\(y=\frac12x-2\)`],
   e:String.raw`Прямая пересекает ось \(y\) в точке \(-2\), это свободный член. От \((0,-2)\) до \((1,0)\): на 1 вправо и на 2 вверх, наклон 2. Уравнение \(y=2x-2\).<p>Ловушка \(y=2x+1\): число 1 — это пересечение с осью \(x\), а не \(y\).</p>` },

 { d:'geo', t:'mc', a:1,
   q:String.raw`One acute angle of a right triangle has a measure of \(34^\circ\). What is the measure, in degrees, of the other acute angle?`,
   o:['34', '56', '66', '146'],
   e:String.raw`Острые углы прямоугольного треугольника в сумме дают \(90^\circ\): \(90-34=56^\circ\).<p>Ловушка 146: вычесть из \(180^\circ\) и забыть про прямой угол.</p>` },

 { d:'adv', t:'mc', a:2,
   q:String.raw`Which expression is equivalent to \((3x^2-5x+4)-(x^2+2x-6)\)?`,
   o:[String.raw`\(2x^2-7x-2\)`, String.raw`\(2x^2-3x-2\)`, String.raw`\(2x^2-7x+10\)`, String.raw`\(4x^2-3x-2\)`],
   e:String.raw`Минус перед скобкой меняет знак <b>каждого</b> слагаемого: \(3x^2-5x+4-x^2-2x+6=2x^2-7x+10\).<p>Ловушка \(2x^2-3x-2\): поменять знак только у первого слагаемого.</p>` },

 { d:'alg', t:'spr', acc:['15'],
   q:'A printer has already printed 60 pages of a document. It prints the remaining pages at a constant rate of 24 pages per minute. The document has a total of 420 pages. How many minutes will it take to print the remaining pages?',
   e:String.raw`\(60+24t=420\Rightarrow24t=360\Rightarrow t=15\).<p>Ловушка 17.5: разделить \(420/24\), не учитывая уже напечатанные страницы.</p>` },

 { d:'adv', t:'mc', a:3,
   q:String.raw`Which expression is equivalent to \(x^2-3x-28\)?`,
   o:[String.raw`\((x+7)(x-4)\)`, String.raw`\((x-14)(x+2)\)`, String.raw`\((x-7)(x-4)\)`, String.raw`\((x-7)(x+4)\)`],
   e:String.raw`Нужны два числа с произведением \(-28\) и суммой \(-3\): это \(-7\) и \(4\). Получаем \((x-7)(x+4)\).<p>Ловушка \((x+7)(x-4)\): сумма равна \(+3\).</p>` },

 { d:'psda', t:'mc', a:2,
   q:'At a market, 3 kilograms of apples cost $7.20. At this rate, how much do 5 kilograms of apples cost?',
   o:['$9.20', '$10.80', '$12.00', '$36.00'],
   e:String.raw`Один килограмм стоит \(7.20/3=2.40\), пять — \(2.40\cdot5=12.00\).<p>Ловушка $9.20: прибавить 2 к цене, потому что вес вырос на 2. Ловушка $36.00: умножить всю цену на 5.</p>` },

 { d:'alg', t:'mc', a:1,
   q:'Nina has saved $40 and earns $15 for each hour she works. She wants to have at least $250. What is the minimum number of whole hours Nina must work?',
   o:['13', '14', '16', '17'],
   e:String.raw`\(40+15h\ge250\Rightarrow15h\ge210\Rightarrow h\ge14\).<p>Ловушка 17: разделить \(250/15\) и забыть, что $40 уже есть.</p>` },

 { d:'adv', t:'spr', acc:['28'],
   q:String.raw`The function \(f\) is defined by \(f(x)=2x^2-3x+1\). What is the value of \(f(-3)\)?`,
   e:String.raw`\(f(-3)=2\cdot9-3\cdot(-3)+1=18+9+1=28\).<p>Ловушка 10: написать \(-9\) вместо \(+9\). В калькуляторе ставь \(-3\) в скобки.</p>` },

 { d:'adv', t:'mc', a:0,
   q:String.raw`The function \(P(t)=3{,}200(0.94)^t\) gives the predicted population of a town \(t\) years after 2015. What is the best interpretation of the number 0.94 in this context?`,
   o:['The population decreases by 6% each year.', 'The population decreases by 94% each year.', 'The population increases by 6% each year.', 'The population decreases by 0.94 each year.'],
   e:String.raw`Каждый год население умножается на 0.94, то есть остаётся 94% от предыдущего года. Значит, оно уменьшается на \(100-94=6\%\) в год.<p>Ловушка «94%»: столько <b>остаётся</b>, а не уходит.</p>` },

 { d:'alg', t:'mc', a:0,
   q:String.raw`\[\begin{aligned}3x+2y&=19\\ x-2y&=1\end{aligned}\] The solution to the given system of equations is \((x,y)\). What is the value of \(y\)?`,
   o:['2', '3', '5', '7'],
   e:String.raw`Сложим уравнения: \(4x=20\Rightarrow x=5\). Из второго: \(5-2y=1\Rightarrow y=2\).<p>Ловушка 5: это \(x\).</p>` },

 { d:'psda', t:'spr', acc:['17'],
   q:'The mean of five numbers is 14. Four of the numbers are 10, 12, 15, and 16. What is the fifth number?',
   e:String.raw`Сумма всех пяти чисел: \(14\cdot5=70\). Известные четыре дают 53, пятое \(70-53=17\).<p>Ловушка 14: решить, что недостающее число равно среднему.</p>` },

 { d:'geo', t:'mc', a:1,
   q:String.raw`The area of a circle is \(49\pi\) square centimeters. What is the circumference, in centimeters, of the circle?`,
   o:[String.raw`\(7\pi\)`, String.raw`\(14\pi\)`, String.raw`\(24.5\pi\)`, String.raw`\(98\pi\)`],
   e:String.raw`\(\pi r^2=49\pi\Rightarrow r=7\). Длина окружности \(2\pi\cdot7=14\pi\).<p>Ловушка \(7\pi\): забыть множитель 2.</p>` },

 { d:'adv', t:'mc', a:2,
   q:String.raw`\[2\sqrt{x-3}=10\] What is the solution to the given equation?`,
   o:['13', '22', '28', '53'],
   e:String.raw`Сначала раздели на 2: \(\sqrt{x-3}=5\Rightarrow x-3=25\Rightarrow x=28\).<p>Ловушка 22: вычесть 3 вместо прибавления. Ловушка 53: возвести в квадрат, не разобравшись с множителем 2.</p>` },

 { d:'alg', t:'mc', a:3,
   q:String.raw`In the \(xy\)-plane, line \(k\) is perpendicular to the graph of \(2x+5y=10\). What is the slope of line \(k\)?`,
   o:[String.raw`\(-\frac52\)`, String.raw`\(-\frac25\)`, String.raw`\(\frac25\)`, String.raw`\(\frac52\)`],
   e:String.raw`\(5y=-2x+10\Rightarrow y=-\frac25x+2\), наклон \(-\frac25\). У перпендикулярной прямой наклон обратный и с противоположным знаком: \(\frac52\).<p>Ловушка \(-\frac25\): это наклон параллельной прямой.</p>` },

 { d:'adv', t:'mc', a:1,
   q:String.raw`\[x^2-8x+11=0\] Which of the following is a solution to the given equation?`,
   o:[String.raw`\(-4+\sqrt5\)`, String.raw`\(4+\sqrt5\)`, String.raw`\(4+\sqrt{11}\)`, String.raw`\(8+\sqrt5\)`],
   e:String.raw`\((x-4)^2=16-11=5\Rightarrow x=4\pm\sqrt5\).<p>Ловушка \(-4+\sqrt5\): перепутать знак в формуле \(-\frac{b}{2a}\). Проверка в Desmos: корни \(\approx1.76\) и \(6.24\).</p>` },

 { d:'alg', t:'spr', acc:['4'],
   q:String.raw`In the \(xy\)-plane, line \(\ell\) passes through the points \((-3,\ 10)\) and \((5,\ -6)\). What is the \(y\)-coordinate of the \(y\)-intercept of line \(\ell\)?`,
   e:String.raw`Наклон \(\frac{-6-10}{5-(-3)}=\frac{-16}{8}=-2\). \(b=10-(-2)(-3)=10-6=4\).<p>Ловушка 16: ошибка со знаком, \(10+6\).</p>` },

 { d:'psda', t:'mc', a:3,
   q:'A researcher selected 200 students at random from all the students at a high school and asked each of them how many hours they sleep per night. What is the largest population to which the results of the survey can be generalized?',
   o:['The 200 students in the sample', 'All high school students in the city', 'All students at the school who own a car', 'All students at the school'],
   e:'Выборку делали случайно из всех учеников <b>этой</b> школы. Поэтому выводы можно распространить на всех учеников этой школы, но не дальше.<p>Ловушка «in the city»: ученики других школ не могли попасть в выборку.</p>' },

 { d:'geo', t:'spr', acc:['48'],
   q:String.raw`In triangle \(ABC\), angle \(C\) is a right angle, \(AB=50\), and \(\sin A=\frac{7}{25}\). What is the length of \(\overline{AC}\)?`,
   e:String.raw`\(\sin A=\frac{BC}{AB}\Rightarrow BC=50\cdot\frac{7}{25}=14\). \(AC=\sqrt{50^2-14^2}=\sqrt{2304}=48\).<p>Ловушка 14: это \(BC\), катет напротив угла \(A\).</p>` },

 { d:'adv', t:'spr', acc:['12'],
   q:String.raw`\[3x^2-px+12=0\] In the given equation, \(p\) is a positive constant. The equation has exactly one real solution. What is the value of \(p\)?`,
   e:String.raw`Один корень — дискриминант равен нулю: \(p^2-4\cdot3\cdot12=0\Rightarrow p^2=144\Rightarrow p=12\).<p>Ловушка 144: забыть извлечь корень.</p>` },

 { d:'alg', t:'mc', a:3,
   q:String.raw`\[a(2x+3)=8x+b\] In the given equation, \(a\) and \(b\) are constants. If the equation has infinitely many solutions, what is the value of \(a+b\)?`,
   o:['4', '8', '12', '16'],
   e:String.raw`Обе части должны совпадать полностью: \(2a=8\Rightarrow a=4\) и \(3a=b\Rightarrow b=12\). \(a+b=16\).<p>Ловушки 4 и 12: ответить только \(a\) или только \(b\).</p>` }
];

const MODULE2 = [
 { d:'alg', t:'mc', a:2,
   q:String.raw`\[4(x-3)=2x+10\] What value of \(x\) is the solution to the given equation?`,
   o:['1', '6.5', '11', '22'],
   e:String.raw`\(4x-12=2x+10\Rightarrow2x=22\Rightarrow x=11\).<p>Ловушка 6.5: умножить на 4 только \(x\) и оставить \(-3\).</p>` },

 { d:'adv', t:'mc', a:0,
   q:String.raw`Which expression is equivalent to \((a^3b^{-2})^2\cdot b^7\), where \(a\gt0\) and \(b\gt0\)?`,
   o:[String.raw`\(a^6b^3\)`, String.raw`\(a^9b^3\)`, String.raw`\(a^5b^5\)`, String.raw`\(a^6b^{11}\)`],
   e:String.raw`При возведении степени в степень показатели умножаются: \(a^6b^{-4}\). При умножении складываются: \(b^{-4+7}=b^3\). Ответ \(a^6b^3\).<p>Ловушка \(a^9\): возвести показатель 3 в квадрат вместо умножения на 2.</p>` },

 { d:'psda', t:'mc', a:2,
   q:'During a sale, the price of a jacket was reduced by 20%. The sale price of the jacket was $48.00. What was the price of the jacket before the sale?',
   o:['$38.40', '$57.60', '$60.00', '$68.00'],
   e:String.raw`Осталось 80% цены: \(0.8p=48\Rightarrow p=60\).<p>Ловушка $57.60: прибавить 20% к новой цене. Проценты считали от <b>старой</b> цены.</p>` },

 { d:'geo', t:'mc', a:1,
   q:String.raw`<div class="figwrap"><svg class="fig" viewBox="0 0 286 298" style="max-width:320px" role="img" aria-label="Geometric figure"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><line x1="34" y1="222.6" x2="251.5" y2="222.6"/><line x1="34" y1="75.4" x2="251.5" y2="75.4"/><line x1="146.4" y1="264" x2="126.3" y2="34"/><path d="M162.8 222.6 A20 20 0 0 0 141.1 202.7" stroke-width="1.1"/><path d="M131.6 95.3 A20 20 0 0 0 149.9 75.4" stroke-width="1.1"/></g><text x="183.3" y="183.4" text-anchor="middle" style="font-size:15px;font-style:normal">(5<tspan font-style="italic">x</tspan> − 30)°</text><text x="174.1" y="120.9" text-anchor="middle" style="font-size:15px;font-style:normal">(3<tspan font-style="italic">x</tspan> + 10)°</text><text x="264.3" y="80.4" text-anchor="middle" style="font-size:15px;font-style:italic">ℓ</text><text x="264.3" y="227.6" text-anchor="middle" style="font-size:15px;font-style:italic">m</text></svg></div>In the figure, lines \(\ell\) and \(m\) are parallel and are intersected by a transversal. What is the value of \(x\)?`,
   o:['20', '25', '85', '95'],
   e:String.raw`Отмеченные углы лежат между параллельными прямыми по одну сторону от секущей, их сумма \(180^\circ\): \((5x-30)+(3x+10)=180\Rightarrow8x=200\Rightarrow x=25\).<p>Ловушка 20: приравнять углы, \(5x-30=3x+10\). Ловушки 95 и 85: сами углы.</p>` },

 { d:'alg', t:'mc', a:3,
   q:String.raw`\[\begin{aligned}y&\gt2x-3\\ y&\le-x+5\end{aligned}\] Which point \((x,y)\) is a solution to the given system of inequalities in the \(xy\)-plane?`,
   o:[String.raw`\((4,\ 4)\)`, String.raw`\((3,\ 1)\)`, String.raw`\((0,\ 6)\)`, String.raw`\((1,\ 3)\)`],
   e:String.raw`Точка должна подходить под <b>оба</b> неравенства. \((1,3)\): \(3\gt-1\) ✓ и \(3\le4\) ✓.<p>\((3,1)\): \(1\gt3\) ✗. \((4,4)\): \(4\gt5\) ✗. \((0,6)\): \(6\le5\) ✗.</p>` },

 { d:'adv', t:'mc', a:1,
   q:String.raw`<div class="figwrap"><svg class="fig" viewBox="0 0 318 262" role="img" aria-label="Graph in the coordinate plane"><g fill="none" stroke="currentColor" stroke-linejoin="round"><line x1="38" y1="238" x2="38" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="64" y1="238" x2="64" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="90" y1="238" x2="90" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="116" y1="238" x2="116" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="142" y1="238" x2="142" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="168" y1="238" x2="168" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="194" y1="238" x2="194" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="220" y1="238" x2="220" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="246" y1="238" x2="246" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="272" y1="238" x2="272" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="298" y1="238" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="238" x2="298" y2="238" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="219.7" x2="298" y2="219.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="201.3" x2="298" y2="201.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="183" x2="298" y2="183" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="164.7" x2="298" y2="164.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="146.3" x2="298" y2="146.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="128" x2="298" y2="128" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="109.7" x2="298" y2="109.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="91.3" x2="298" y2="91.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="73" x2="298" y2="73" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="54.7" x2="298" y2="54.7" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="36.3" x2="298" y2="36.3" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="18" x2="298" y2="18" stroke-opacity=".22" stroke-width="1"/><line x1="38" y1="128" x2="298" y2="128" stroke-width="1.6"/><line x1="90" y1="238" x2="90" y2="18" stroke-width="1.6"/><polyline points="86.8,22.3 90,36.3 93.3,49.8 96.5,62.7 99.8,75 103,86.8 106.3,97.9 109.5,108.5 112.8,118.5 116,128 119.3,136.9 122.5,145.2 125.8,152.9 129,160.1 132.3,166.7 135.5,172.7 138.8,178.1 142,183 145.3,187.3 148.5,191 151.8,194.2 155,196.8 158.3,198.8 161.5,200.2 164.8,201 168,201.3 171.3,201 174.5,200.2 177.8,198.8 181,196.8 184.3,194.2 187.5,191 190.8,187.3 194,183 197.3,178.1 200.5,172.7 203.8,166.7 207,160.1 210.3,152.9 213.5,145.2 216.8,136.9 220,128 223.3,118.5 226.5,108.5 229.8,97.9 233,86.8 236.3,75 239.5,62.7 242.8,49.8 246,36.3 249.3,22.3" stroke-width="2.2"/></g><text x="38" y="144" text-anchor="middle" style="font-size:12.5px;font-style:normal">−2</text><text x="142" y="144" text-anchor="middle" style="font-size:12.5px;font-style:normal">2</text><text x="194" y="144" text-anchor="middle" style="font-size:12.5px;font-style:normal">4</text><text x="246" y="144" text-anchor="middle" style="font-size:12.5px;font-style:normal">6</text><text x="298" y="144" text-anchor="middle" style="font-size:12.5px;font-style:normal">8</text><text x="84" y="242" text-anchor="end" style="font-size:12.5px;font-style:normal">−6</text><text x="84" y="205.3" text-anchor="end" style="font-size:12.5px;font-style:normal">−4</text><text x="84" y="168.7" text-anchor="end" style="font-size:12.5px;font-style:normal">−2</text><text x="84" y="95.3" text-anchor="end" style="font-size:12.5px;font-style:normal">2</text><text x="84" y="58.7" text-anchor="end" style="font-size:12.5px;font-style:normal">4</text><text x="84" y="22" text-anchor="end" style="font-size:12.5px;font-style:normal">6</text><text x="308" y="132" text-anchor="middle" style="font-size:12.5px;font-style:italic">x</text><text x="90" y="12" text-anchor="middle" style="font-size:12.5px;font-style:italic">y</text></svg></div>Which equation represents the parabola shown in the \(xy\)-plane?`,
   o:[String.raw`\(y=(x+3)^2-4\)`, String.raw`\(y=(x-3)^2-4\)`, String.raw`\(y=(x-3)^2+4\)`, String.raw`\(y=(x-1)(x+5)\)`],
   e:String.raw`Вершина в точке \((3,-4)\), ветви вверх. Вид \(y=(x-h)^2+k\) даёт \(y=(x-3)^2-4\). Проверка: при \(x=1\) \(y=0\) ✓.<p>Ловушка \((x-1)(x+5)\): нули графика 1 и 5, поэтому нужен множитель \((x-5)\).</p>` },

 { d:'alg', t:'spr', acc:['10'],
   q:'A group of 14 people bought tickets to a museum. Each child ticket cost $5 and each adult ticket cost $8. The total cost of the tickets was $100. How many adult tickets did the group buy?',
   e:String.raw`\(c+a=14\), \(5c+8a=100\). Если бы все билеты были детскими, вышло бы $70. Лишние $30 дают взрослые, по $3 каждый: \(a=10\).<p>Ловушка 4: число детских билетов.</p>` },

 { d:'adv', t:'spr', acc:['5'],
   q:String.raw`\[2x^2-10x+7=0\] What is the sum of the solutions to the given equation?`,
   e:String.raw`Сумма корней \(-\frac ba=\frac{10}{2}=5\). Сами корни искать не нужно.<p>Ловушка 10: забыть разделить на коэффициент 2.</p>` },

 { d:'psda', t:'mc', a:2,
   q:'The table shows the drink preferences of 120 adults.<table class="mini"><tr><th></th><th>Tea</th><th>Coffee</th><th>Total</th></tr><tr><th>Under 40</th><td>18</td><td>32</td><td>50</td></tr><tr><th>40 or older</th><td>42</td><td>28</td><td>70</td></tr><tr><th>Total</th><td>60</td><td>60</td><td>120</td></tr></table>If one of the adults under 40 is selected at random, what is the probability that this person prefers tea?',
   o:['0.15', '0.30', '0.36', '0.64'],
   e:String.raw`Выбирают только среди людей младше 40, их 50. Чай предпочитают 18: \(\frac{18}{50}=0.36\).<p>Ловушка 0.15: делить на всех 120. Ловушка 0.30: делить на всех любителей чая, 60.</p>` },

 { d:'alg', t:'mc', a:0,
   q:String.raw`The function \(V(t)=900-45t\) gives the volume of water, in gallons, in a small pool \(t\) minutes after it begins to drain. What is the best interpretation of the number 45 in this context?`,
   o:['The pool loses 45 gallons of water each minute.', 'The pool initially contains 45 gallons of water.', 'The pool contains 45 gallons of water after 1 minute.', 'It takes 45 minutes to empty the pool.'],
   e:String.raw`Число перед \(t\) — скорость изменения. Каждую минуту объём уменьшается на 45 галлонов.<p>Начальный объём — 900, а время опустошения \(900/45=20\) минут.</p>` },

 { d:'adv', t:'mc', a:3,
   q:String.raw`Which expression is equivalent to \(\dfrac{3}{x-2}+\dfrac{5}{x+1}\), where \(x\gt2\)?`,
   o:[String.raw`\(\dfrac{8x-13}{(x-2)(x+1)}\)`, String.raw`\(\dfrac{8}{(x-2)(x+1)}\)`, String.raw`\(\dfrac{8}{2x-1}\)`, String.raw`\(\dfrac{8x-7}{(x-2)(x+1)}\)`],
   e:String.raw`Общий знаменатель \((x-2)(x+1)\): \(3(x+1)+5(x-2)=3x+3+5x-10=8x-7\).<p>Ловушка \(\frac{8}{2x-1}\): складывать числители и знаменатели по отдельности. Проверка: при \(x=3\) выходит \(3+1.25=4.25=\frac{17}{4}\) ✓.</p>` },

 { d:'geo', t:'mc', a:1,
   q:String.raw`\[x^2+y^2+6x-2y=15\] The graph of the given equation in the \(xy\)-plane is a circle. What are the coordinates of the center of the circle?`,
   o:[String.raw`\((6,\ -2)\)`, String.raw`\((-3,\ 1)\)`, String.raw`\((-6,\ 2)\)`, String.raw`\((3,\ -1)\)`],
   e:String.raw`\((x+3)^2+(y-1)^2=15+9+1=25\). Центр \((-3,\ 1)\), радиус 5.<p>Ловушка \((3,-1)\): не поменять знаки. Ловушка \((-6,2)\): не разделить коэффициенты пополам.</p>` },

 { d:'alg', t:'mc', a:1,
   q:String.raw`In the \(xy\)-plane, the graph of \(y=3x-4\) is translated up 6 units. What is the \(x\)-coordinate of the \(x\)-intercept of the resulting graph?`,
   o:[String.raw`\(-2\)`, String.raw`\(-\frac23\)`, String.raw`\(\frac43\)`, String.raw`\(\frac{10}{3}\)`],
   e:String.raw`После сдвига вверх на 6: \(y=3x-4+6=3x+2\). При \(y=0\): \(x=-\frac23\).<p>Ловушка \(\frac43\): пересечение исходной прямой. Ловушка \(\frac{10}{3}\): сдвиг вниз вместо вверх.</p>` },

 { d:'adv', t:'spr', acc:['-16'],
   q:String.raw`The function \(f\) is defined by \(f(x)=(x-6)(x+2)\). What is the minimum value of \(f(x)\)?`,
   e:String.raw`Нули 6 и \(-2\), вершина посередине: \(x=\frac{6+(-2)}{2}=2\). \(f(2)=(-4)(4)=-16\).<p>Ловушка 2: это \(x\) вершины. Ловушка \(-12\): это \(f(0)\).</p>` },

 { d:'adv', t:'mc', a:0,
   q:String.raw`A culture contains 500 bacteria at the start of an experiment. The number of bacteria doubles every 3 hours. Which function gives the number of bacteria \(t\) hours after the start of the experiment?`,
   o:[String.raw`\(N(t)=500(2)^{t/3}\)`, String.raw`\(N(t)=500(3)^{t/2}\)`, String.raw`\(N(t)=500(2)^{3t}\)`, String.raw`\(N(t)=500(2)^{t}\)`],
   e:String.raw`За \(t\) часов происходит \(\frac t3\) удвоений, поэтому \(N(t)=500(2)^{t/3}\). Проверка: \(N(3)=1000\) ✓.<p>Ловушка \(2^{3t}\): за час получилось бы 3 удвоения.</p>` },

 { d:'psda', t:'mc', a:1,
   q:'The mean of 10 test scores is 72. One of the scores, 95, was recorded incorrectly and should have been 65. What is the mean of the 10 scores after the error is corrected?',
   o:['66', '69', '72', '75'],
   e:String.raw`Сумма уменьшится на \(95-65=30\). Среднее уменьшится на \(\frac{30}{10}=3\): \(72-3=69\).<p>Все десять чисел знать не нужно — достаточно суммы \(720\).</p>` },

 { d:'geo', t:'spr', acc:['36'],
   q:String.raw`The height of an equilateral triangle is \(6\sqrt3\). What is the perimeter of the triangle?`,
   e:String.raw`Высота делит треугольник на два \(30^\circ\)-\(60^\circ\)-\(90^\circ\). Она лежит напротив \(60^\circ\): \(x\sqrt3=6\sqrt3\Rightarrow x=6\). Сторона \(2x=12\), периметр 36.<p>Ловушка 18: принять половину стороны за всю сторону.</p>` },

 { d:'adv', t:'mc', a:1,
   q:String.raw`\[\begin{aligned}y&=x^2+3x-7\\ y&=x+1\end{aligned}\] The solution to the given system of equations for which \(x\lt0\) is \((x,y)\). What is the value of \(y\)?`,
   o:[String.raw`\(-4\)`, String.raw`\(-3\)`, String.raw`\(2\)`, String.raw`\(3\)`],
   e:String.raw`\(x^2+3x-7=x+1\Rightarrow x^2+2x-8=0\Rightarrow x=2\) или \(x=-4\). Нужен \(x=-4\), тогда \(y=-4+1=-3\).<p>Ловушка \(-4\): это \(x\). Ловушка 3: \(y\) для второго решения.</p>` },

 { d:'alg', t:'spr', acc:['-12.5','-25/2'],
   q:String.raw`\[\begin{aligned}5x-4y&=9\\ kx+10y&=3\end{aligned}\] In the given system of equations, \(k\) is a constant. If the system has no solution, what is the value of \(k\)?`,
   e:String.raw`Коэффициенты пропорциональны: \(\frac{k}{5}=\frac{10}{-4}=-2.5\Rightarrow k=-12.5\). Правая часть: \(9\cdot(-2.5)=-22.5\ne3\), прямые разные.<p>Ловушка 12.5: потерять минус.</p>` },

 { d:'adv', t:'mc', a:1,
   q:String.raw`The expression \(2x^2+bx-15\), where \(b\) is a constant, has \(x-5\) as a factor. What is the value of \(b\)?`,
   o:[String.raw`\(-13\)`, String.raw`\(-7\)`, String.raw`\(3\)`, String.raw`\(7\)`],
   e:String.raw`При \(x=5\) выражение равно нулю: \(50+5b-15=0\Rightarrow b=-7\). Тогда \(2x^2-7x-15=(x-5)(2x+3)\) ✓.<p>Ловушка 7: подставить \(x=-5\). Ловушка 3: это число из второго множителя.</p>` },

 { d:'geo', t:'mc', a:1,
   q:String.raw`A sector of a circle with radius 15 has an arc length of \(6\pi\). What is the area of the sector?`,
   o:[String.raw`\(30\pi\)`, String.raw`\(45\pi\)`, String.raw`\(90\pi\)`, String.raw`\(225\pi\)`],
   e:String.raw`Дуга составляет \(\frac{6\pi}{30\pi}=\frac15\) окружности. Сектор — такая же часть круга: \(\frac15\cdot225\pi=45\pi\).<p>Ловушка \(90\pi\): радиус умножить на дугу и забыть \(\frac12\). Ловушка \(30\pi\): длина всей окружности.</p>` },

 { d:'alg', t:'mc', a:1,
   q:String.raw`An electric company charges $0.12 per kilowatt-hour for the first 500 kilowatt-hours used in a month and $0.18 per kilowatt-hour for each kilowatt-hour used beyond 500. A customer's bill for one month was $96.00. How many kilowatt-hours did the customer use that month?`,
   o:['533', '700', '800', '900'],
   e:String.raw`Первые 500 кВт·ч стоят \(0.12\cdot500=60\). Остаток \(96-60=36\) — по $0.18: \(\frac{36}{0.18}=200\). Всего \(500+200=700\).<p>Ловушка 800: \(96/0.12\), один тариф на всё. Ловушка 533: \(96/0.18\).</p>` }
];
