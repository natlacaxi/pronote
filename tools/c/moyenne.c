#include <stdio.h>
/* Saisir des paires "note coefficient", puis Ctrl+D */
int main(void) {
    double n, c, s = 0, t = 0;
    while (scanf("%lf %lf", &n, &c) == 2) { s += n * c; t += c; }
    if (t <= 0) { puts("Aucune note"); return 1; }
    printf("Moyenne : %.2f/20\n", s / t);
    return 0;
}
