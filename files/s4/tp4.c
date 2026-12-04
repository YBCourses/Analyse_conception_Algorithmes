/* TP 4 - Hachage, tri fusion et tri rapide en C  (code de départ)
   Compilation : gcc tp4.c -o tp4 -O0 -Wall
   Exécution   : ./tp4   (Windows : tp4.exe) */
#include <stdio.h>
#include <stdlib.h>

#define M 101                          /* nombre de cases de la table de hachage */
#define MAXN 1700                      /* taille maximale des tableaux à trier */

typedef struct Cell {
    int cle;
    struct Cell *suivant;
} Cell;

Cell *table[M];                        /* M listes chaînées, une par case */

int nb_malloc = 0, nb_free = 0;        /* pour vérifier qu'il n'y a pas de fuite */
int nb_comp = 0;                       /* nombre de comparaisons comptées */

/* ---------- Outils fournis ---------- */
static unsigned long graine = 2024;
static int alea(int m) {                         /* petit générateur déterministe, résultat entre 0 et m-1 */
    graine = (graine * 1103515245UL + 12345UL) & 0x7fffffffUL;
    return (int)((graine >> 8) % (unsigned long)m);
}

void echanger(int *x, int *y) { int tmp = *x; *x = *y; *y = tmp; }

void ht_init(Cell *table[]) {
    int i;
    for (i = 0; i < M; i++) table[i] = NULL;
}

int longueur_chaine(Cell *c) {
    int n = 0;
    while (c != NULL) { n++; c = c->suivant; }
    return n;
}

int plus_longue_chaine(Cell *table[]) {
    int i, max = 0;
    for (i = 0; i < M; i++) {
        int l = longueur_chaine(table[i]);
        if (l > max) max = l;
    }
    return max;
}

void ht_liberer(Cell *table[]) {
    int i;
    for (i = 0; i < M; i++) {
        Cell *c = table[i];
        while (c != NULL) {
            Cell *suiv = c->suivant;
            free(c);
            nb_free++;
            c = suiv;
        }
        table[i] = NULL;
    }
}

/* ---------- TODO 1 : insertion dans la table (insertion en tête de chaîne) ---------- */
void ht_inserer(Cell *table[], int cle) {
    /* TODO 1 : ranger la clé dans la table, avec la méthode vue en cours (chaînage).
         1. calculer la case : i = cle % M
         2. créer une cellule :  Cell *c = (Cell *)malloc(sizeof(Cell));  puis nb_malloc++
         3. c->cle = cle;
         4. c->suivant = table[i];     (la nouvelle cellule pointe vers l'ancienne tête)
         5. table[i] = c;              (la case pointe vers la nouvelle cellule)
       On n'a pas besoin de vérifier les doublons dans ce TP. */
}

/* ---------- TODO 2 : recherche dans la table ---------- */
Cell *ht_chercher(Cell *table[], int cle) {
    /* TODO 2 : renvoyer la cellule qui contient cle, ou NULL si elle est absente.
         1. partir de la tête de la chaîne de la case cle % M :  Cell *c = table[cle % M];
         2. tant que c n'est pas NULL : faire nb_comp++ (une comparaison de plus),
            renvoyer c si c->cle == cle, sinon passer à la cellule suivante (c = c->suivant)
         3. si la boucle se termine, la clé est absente : renvoyer NULL
       nb_comp mesure le coût de la recherche : nombre de cellules examinées. */
    return NULL;
}

/* ---------- Tableaux à trier : outils fournis ---------- */
void remplir(int t[], int n, int mode) {         /* mode 0 : mélangé, 1 : déjà trié, 2 : trié à l'envers */
    int i;
    for (i = 0; i < n; i++) t[i] = (mode == 2) ? n - i : i + 1;
    if (mode == 0)
        for (i = n - 1; i > 0; i--) echanger(&t[i], &t[alea(i + 1)]);
}

int est_trie(int t[], int n) {
    int i;
    for (i = 1; i < n; i++) if (t[i - 1] > t[i]) return 0;
    return 1;
}

void afficher(int t[], int n) {
    int i;
    printf("[");
    for (i = 0; i < n; i++) printf("%s%d", i ? " " : "", t[i]);
    printf("]");
}

/* ---------- TODO 3 : fusion de deux moitiés triées ---------- */
void fusionner(int t[], int tmp[], int g, int m, int d) {
    /* TODO 3 : t[g..m] et t[m+1..d] sont triées. Les fusionner en un seul intervalle trié t[g..d].
         Le résultat se construit dans le tableau de travail tmp :
         1. i = g (moitié gauche), j = m + 1 (moitié droite), k = g (position dans tmp)
         2. tant que i <= m ET j <= d : nb_comp++ (une comparaison), puis
              si t[i] <= t[j] : tmp[k++] = t[i++];   sinon : tmp[k++] = t[j++];
         3. recopier ce qui reste de la moitié gauche :  while (i <= m) tmp[k++] = t[i++];
         4. recopier ce qui reste de la moitié droite :  while (j <= d) tmp[k++] = t[j++];
         5. recopier tmp dans t :  for (k = g; k <= d; k++) t[k] = tmp[k]; */
}

/* ---------- TODO 4 : tri fusion ---------- */
void tri_fusion(int t[], int tmp[], int g, int d) {
    /* TODO 4 : trier t[g..d] avec la stratégie « diviser pour régner » :
         - si g >= d : un seul élément (ou aucun), déjà trié : return
         - m = (g + d) / 2
         - trier la moitié gauche : tri_fusion(t, tmp, g, m)
         - trier la moitié droite : tri_fusion(t, tmp, m + 1, d)
         - fusionner les deux moitiés : fusionner(t, tmp, g, m, d) */
}

/* ---------- TODO 5 : partition autour du pivot (pivot = dernier élément) ---------- */
int partitionner(int t[], int g, int d) {
    /* TODO 5 : ranger t[g..d] autour du pivot t[d] et renvoyer la position finale du pivot.
         1. pivot = t[d];  i = g;   (i est la frontière de la zone des « plus petits »)
         2. pour j de g à d - 1 : nb_comp++ (une comparaison), puis
              si t[j] < pivot : echanger(&t[i], &t[j]);  i++;
         3. placer le pivot à la frontière :  echanger(&t[i], &t[d]);
         4. renvoyer i */
    return g;
}

void tri_rapide(int t[], int g, int d) {          /* fourni : pivot = dernier */
    if (g >= d) return;
    int p = partitionner(t, g, d);
    tri_rapide(t, g, p - 1);
    tri_rapide(t, p + 1, d);
}

/* ---------- TODO 6 (facultatif) : pivot au milieu ---------- */
int partitionner_milieu(int t[], int g, int d) {
    /* TODO 6 : même partition, mais avec pour pivot l'élément du MILIEU.
       Astuce : amener l'élément du milieu en dernière position, puis réutiliser partitionner :
         echanger(&t[(g + d) / 2], &t[d]);
         return partitionner(t, g, d);
       Tant que vous ne l'avez pas écrit, cette fonction se contente de réutiliser le pivot dernier. */
    return partitionner(t, g, d);
}

void tri_rapide_milieu(int t[], int g, int d) {   /* fourni : pivot = élément du milieu */
    if (g >= d) return;
    int p = partitionner_milieu(t, g, d);
    tri_rapide_milieu(t, g, p - 1);
    tri_rapide_milieu(t, p + 1, d);
}

/* ====================== Expériences (fournies) ====================== */
static void afficher_chaine(Cell *table[], int i) {
    Cell *c = table[i];
    printf("case %3d :", i);
    if (c == NULL) printf(" vide");
    while (c != NULL) { printf(" %d", c->cle); if (c->suivant) printf(" ->"); c = c->suivant; }
    printf("\n");
}

static void chercher_et_compter(Cell *table[], int cle) {
    Cell *x;
    nb_comp = 0;
    x = ht_chercher(table, cle);
    printf("chercher %3d : %s, %d comparaisons\n", cle, x ? "trouvé" : "absent", nb_comp);
}

static void mesurer_table(int n, int *plus_longue, double *moyenne) {
    int i, total = 0;
    int cles[1000];
    ht_init(table);
    for (i = 0; i < n; i++) {
        cles[i] = i * 7919 + alea(7919);             /* clés toutes différentes, répartition quelconque */
        ht_inserer(table, cles[i]);
    }
    *plus_longue = plus_longue_chaine(table);
    for (i = 0; i < n; i++) { nb_comp = 0; ht_chercher(table, cles[i]); total += nb_comp; }
    *moyenne = (double)total / n;
    ht_liberer(table);
}

void partie1(void) {
    int cles[5] = {5, 106, 207, 8, 310}, i, n, plus;
    int tailles[5] = {25, 50, 101, 202, 404};
    double moy;
    printf("== Partie 1 : table de hachage à chaînage (M = %d) ==\n", M);
    ht_init(table);
    for (i = 0; i < 5; i++) ht_inserer(table, cles[i]);
    afficher_chaine(table, 5);
    afficher_chaine(table, 8);
    afficher_chaine(table, 7);
    afficher_chaine(table, 99);
    printf("plus longue chaîne : %d\n", plus_longue_chaine(table));
    chercher_et_compter(table, 106);
    chercher_et_compter(table, 5);
    chercher_et_compter(table, 308);
    chercher_et_compter(table, 99);
    ht_liberer(table);
    printf("malloc = %d, free = %d\n", nb_malloc, nb_free);
    printf("\n%6s | %6s | %-16s | %s\n", "n", "alpha", "plus longue chaîne", "comparaisons moyennes (recherche réussie)");
    for (i = 0; i < 5; i++) {
        n = tailles[i];
        mesurer_table(n, &plus, &moy);
        printf("%6d | %6.2f | %-18d | %.2f\n", n, (double)n / M, plus, moy);
    }
    printf("malloc = %d, free = %d\n", nb_malloc, nb_free);
}

void partie2(void) {
    int t[MAXN], tmp[MAXN], n, mode, k;
    int tailles[3] = {100, 400, 1600};
    int v[8] = {5, 2, 8, 1, 9, 3, 7, 4};
    printf("== Partie 2 : le tri fusion ==\n");
    printf("avant : "); afficher(v, 8); printf("\n");
    nb_comp = 0;
    tri_fusion(v, tmp, 0, 7);
    printf("après : "); afficher(v, 8); printf("   trié : %s, %d comparaisons\n", est_trie(v, 8) ? "oui" : "NON", nb_comp);
    printf("\n%6s | %-30s | %s\n", "n", "mélangé (comparaisons, trié ?)", "déjà trié (comparaisons, trié ?)");
    for (k = 0; k < 3; k++) {
        n = tailles[k];
        printf("%6d |", n);
        for (mode = 0; mode < 2; mode++) {
            remplir(t, n, mode);
            nb_comp = 0;
            tri_fusion(t, tmp, 0, n - 1);
            printf(" %-8d %-20s |", nb_comp, est_trie(t, n) ? "trié" : "NON TRIÉ");
        }
        printf("\n");
    }
}

void partie3(void) {
    int t[MAXN], n, mode, k;
    int tailles[3] = {100, 400, 1600};
    int c[3], cm;
    printf("== Partie 3 : le tri rapide et la mesure ==\n");
    printf("%6s | %-10s %-10s %-10s | %s\n", "n", "mélangé", "trié", "à l'envers", "trié, pivot au milieu");
    for (k = 0; k < 3; k++) {
        n = tailles[k];
        for (mode = 0; mode < 3; mode++) {
            remplir(t, n, mode);
            nb_comp = 0;
            tri_rapide(t, 0, n - 1);
            c[mode] = est_trie(t, n) ? nb_comp : -1;   /* -1 : tableau mal trié */
        }
        remplir(t, n, 1);
        nb_comp = 0;
        tri_rapide_milieu(t, 0, n - 1);
        cm = est_trie(t, n) ? nb_comp : -1;
        printf("%6d | %-10d %-10d %-10d | %d\n", n, c[0], c[1], c[2], cm);
    }
}

int main(void) {
    partie1();

    /* Au fil du TP, activez les parties suivantes une par une (supprimez les marques de commentaire) : */
    /* printf("\n"); partie2(); */
    /* printf("\n"); partie3(); */
    printf("\nmalloc = %d, free = %d\n", nb_malloc, nb_free);
    return 0;
}
