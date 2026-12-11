/* TP 5 - Glouton et programmation dynamique en C  (code de départ)
   Compilation : gcc tp5.c -o tp5 -O0 -Wall
   Exécution   : ./tp5   (Windows : tp5.exe) */
#include <stdio.h>
#include <string.h>
#include <time.h>

#define MAXS 200                       /* somme maximale à rendre */
#define MAXF 50                        /* taille des tableaux de Fibonacci */
#define MAXOBJ 10                      /* nombre maximal d'objets du sac à dos */
#define MAXCAP 100                     /* capacité maximale du sac à dos */
#define MAXL 20                        /* longueur maximale d'un mot (distance d'édition) */
#define INF 1000000                    /* « impossible » : plus grand que tout nombre de pièces */

long nb_appels = 0;               /* appels de fonction (ou additions) comptés */

/* ---------- Outils fournis ---------- */
static int minp[MAXS + 1];             /* minp[s] : nombre minimal de pièces pour rendre s (partie 1) */
static long memo[MAXF];           /* mémoire de fib_memo : -1 signifie « pas encore calculé » */
static int V[MAXOBJ + 1][MAXCAP + 1];  /* table du sac à dos : V[i][w] */
int D[MAXL + 1][MAXL + 1];             /* table de la distance d'édition */

/* Compare un résultat obtenu à la valeur attendue et affiche OK ou « à corriger ». */
static void verifier(const char *nom, long obtenu, long attendu) {
    printf("%-34s : %ld   %s", nom, obtenu, obtenu == attendu ? "OK" : "à corriger");
    if (obtenu != attendu) printf(" (attendu %ld)", attendu);
    printf("\n");
}

static void nom_systeme(int pieces[], int np, char *buf) {   /* écrit « {20,10,5,2,1} » dans buf */
    int i, k = 0;
    buf[k++] = '{';
    for (i = 0; i < np; i++) k += sprintf(buf + k, "%s%d", i ? "," : "", pieces[i]);
    buf[k++] = '}';
    buf[k] = '\0';
}

/* ---------- TODO 1 : rendre la monnaie avec le glouton ---------- */
int rendre_glouton(int pieces[], int np, int somme) {
    /* TODO 1 : renvoyer le nombre de pièces rendues par l'algorithme glouton.
       Les pièces sont rangées de la plus GRANDE à la plus PETITE (pieces[0] est la plus grande).
         1. nb = 0
         2. pour i de 0 à np - 1 :
              tant que somme >= pieces[i] : somme -= pieces[i]; nb++;
         3. si somme n'est pas 0 à la fin, on ne peut pas rendre exactement : renvoyer -1
         4. sinon renvoyer nb                                                             */
    return -1;      /* à remplacer par votre solution */
}

/* ---------- TODO 2 : rendre la monnaie avec la programmation dynamique ---------- */
int rendre_pd(int pieces[], int np, int somme) {
    /* TODO 2 : renvoyer le NOMBRE MINIMAL de pièces pour rendre somme (-1 si c'est impossible).
       minp[s] est le nombre minimal de pièces pour la somme s (tableau global, déjà déclaré).
         1. minp[0] = 0               (rendre 0 ne demande aucune pièce)
         2. pour s de 1 à somme :
              minp[s] = INF
              pour chaque pièce p = pieces[i], si p <= s et minp[s - p] + 1 < minp[s] :
                  minp[s] = minp[s - p] + 1     (on rend la pièce p, puis on rend le reste s - p)
         3. si minp[somme] vaut INF : renvoyer -1, sinon renvoyer minp[somme]               */
    return -1;      /* à remplacer par votre solution */
}

/* Compte les sommes de 1 à smax pour lesquelles le glouton rend PLUS de pièces que l'optimum (fourni). */
static int compter_ecarts(int pieces[], int np, int smax) {
    int s, ecarts = 0;
    for (s = 1; s <= smax; s++)
        if (rendre_glouton(pieces, np, s) != rendre_pd(pieces, np, s)) ecarts++;
    return ecarts;
}

/* ---------- Fibonacci : version naïve fournie ---------- */
long fib_naif(int n) {
    nb_appels++;
    if (n <= 1) return n;
    return fib_naif(n - 1) + fib_naif(n - 2);
}

static void memo_init(void) {          /* remplit memo de -1 : rien n'est encore calculé */
    int i;
    for (i = 0; i < MAXF; i++) memo[i] = -1;
}

/* ---------- TODO 3 : Fibonacci avec mémoïsation ---------- */
long fib_memo(int n) {
    /* TODO 3 : même fonction que fib_naif, mais en gardant les réponses dans memo.
         1. nb_appels++            (compter chaque appel, comme dans fib_naif)
         2. si n <= 1 : renvoyer n
         3. si memo[n] != -1 : la réponse est déjà connue, la renvoyer
         4. sinon : memo[n] = fib_memo(n - 1) + fib_memo(n - 2);  puis renvoyer memo[n]   */
    return -1;      /* à remplacer par votre solution */
}

/* ---------- TODO 4 : Fibonacci avec un tableau (tabulation) ---------- */
long fib_tab(int n) {
    /* TODO 4 : pas de récursion : on remplit un tableau t de gauche à droite.
         1. long t[MAXF];  t[0] = 0;  et, si n >= 1, t[1] = 1
         2. pour i de 2 à n : t[i] = t[i - 1] + t[i - 2];  nb_appels++   (une addition de plus)
         3. renvoyer t[n]                                                                    */
    return -1;      /* à remplacer par votre solution */
}

/* ---------- TODO 5 : sac à dos 0/1 par programmation dynamique ---------- */
int sac_a_dos(int n, int cap, int poids[], int valeur[]) {
    /* TODO 5 : remplir la table V puis renvoyer V[n][cap], la valeur maximale.
       V[i][w] = meilleure valeur avec les i premiers objets et un sac de w kg.
       L'objet numéro i (de 1 à n) a pour poids poids[i - 1] et pour valeur valeur[i - 1].
         1. pour w de 0 à cap : V[0][w] = 0                 (aucun objet : valeur nulle)
         2. pour i de 1 à n, pour w de 0 à cap :
              V[i][w] = V[i - 1][w];                         (choix « laisser l'objet i »)
              si poids[i - 1] <= w :
                  essai = valeur[i - 1] + V[i - 1][w - poids[i - 1]];   (choix « prendre l'objet i »)
                  si essai > V[i][w] : V[i][w] = essai;
         3. renvoyer V[n][cap]                                                                */
    return -1;      /* à remplacer par votre solution */
}

/* ---------- TODO 6 (facultatif) : retrouver les objets choisis ---------- */
void reconstruire(int n, int cap, int poids[], int choisi[]) {
    /* TODO 6 : après sac_a_dos, la table V est remplie. Remonter la table pour savoir quels objets sont pris.
       choisi[i - 1] vaut 1 si l'objet i est dans le sac, 0 sinon.
         w = cap
         pour i de n à 1 (en descendant) :
             si V[i][w] != V[i - 1][w] : l'objet i est pris : choisi[i - 1] = 1; w -= poids[i - 1];
             sinon : choisi[i - 1] = 0                                                           */
    (void)n; (void)cap; (void)poids; (void)choisi;   /* à supprimer quand vous écrivez le TODO */
}

/* Glouton « meilleure valeur au kilo » pour le sac à dos 0/1 (fourni, pour comparer). */
static int sac_glouton(int n, int cap, int poids[], int valeur[]) {
    int pris[MAXOBJ], total = 0, k, i, meilleur;
    for (i = 0; i < n; i++) pris[i] = 0;
    for (k = 0; k < n; k++) {
        meilleur = -1;                                   /* objet non pris au meilleur rapport valeur / poids */
        for (i = 0; i < n; i++)
            if (!pris[i] && (meilleur < 0 || valeur[i] * poids[meilleur] > valeur[meilleur] * poids[i])) meilleur = i;
        pris[meilleur] = 1;
        if (poids[meilleur] <= cap) { cap -= poids[meilleur]; total += valeur[meilleur]; }
    }
    return total;
}

static void afficher_table(int n, int cap) {
    int i, w;
    printf("      w =");
    for (w = 0; w <= cap; w++) printf("%3d", w);
    printf("\n");
    for (i = 0; i <= n; i++) {
        printf("   i = %d  ", i);
        for (w = 0; w <= cap; w++) printf("%3d", V[i][w]);
        printf("\n");
    }
}

/* ---------- TODO 7 (facultatif) : distance d'édition ---------- */
int dist_edition(const char *a, const char *b) {
    /* TODO 7 : nombre minimal de retouches (supprimer, insérer, remplacer une lettre) pour passer de a à b.
       D[i][j] = distance entre les i premières lettres de a et les j premières lettres de b.
         1. na = strlen(a), nb = strlen(b)
         2. D[i][0] = i  (pour i de 0 à na)   et   D[0][j] = j  (pour j de 0 à nb)
         3. pour i de 1 à na, pour j de 1 à nb :
              coût = (a[i - 1] == b[j - 1]) ? 0 : 1
              D[i][j] = le plus petit de :
                  D[i - 1][j] + 1            (supprimer une lettre de a)
                  D[i][j - 1] + 1            (insérer une lettre de b)
                  D[i - 1][j - 1] + coût     (remplacer, ou garder si les lettres sont identiques)
         4. renvoyer D[na][nb]                                                                    */
    (void)a; (void)b;   /* à supprimer quand vous écrivez le TODO */
    return -1;      /* à remplacer par votre solution */
}

/* ====================== Expériences (fournies) ====================== */
static void ligne_monnaie(int pieces[], int np, int somme) {
    char nom[40];
    int g = rendre_glouton(pieces, np, somme), p = rendre_pd(pieces, np, somme);
    nom_systeme(pieces, np, nom);
    printf("  %-14s somme %3d | glouton : %2d pièces | programmation dynamique : %2d pièces%s\n", nom, somme, g, p, g != p ? "   <- le glouton se trompe" : "");
}

void partie1(void) {
    int a[5] = {20, 10, 5, 2, 1}, b[3] = {4, 3, 1}, c[3] = {12, 5, 1}, s;
    printf("== Partie 1 : rendre la monnaie ==\n");
    verifier("glouton {20,10,5,2,1}, somme 37", rendre_glouton(a, 5, 37), 4);
    verifier("glouton {4,3,1}, somme 6", rendre_glouton(b, 3, 6), 3);
    verifier("prog. dynamique {4,3,1}, somme 6", rendre_pd(b, 3, 6), 2);
    printf("\nGlouton contre programmation dynamique :\n");
    ligne_monnaie(a, 5, 37);
    ligne_monnaie(b, 3, 6);
    ligne_monnaie(c, 3, 15);
    rendre_pd(b, 3, 6);
    printf("\ntableau minp pour {4,3,1}, de la somme 0 à 6 :");
    for (s = 0; s <= 6; s++) printf(" %d", minp[s]);
    printf("\n\nNombre de sommes pour lesquelles le glouton n'est pas optimal :\n");
    printf("  {20,10,5,2,1}, sommes de 1 à 100 : %d\n", compter_ecarts(a, 5, 100));
    printf("  {4,3,1},       sommes de 1 à  30 : %d\n", compter_ecarts(b, 3, 30));
    printf("  {12,5,1},      sommes de 1 à  60 : %d\n", compter_ecarts(c, 3, 60));
}

void partie2(void) {
    int tailles[4] = {10, 20, 30, 40}, k, n;
    long r;
    clock_t t0;
    double ms;
    printf("== Partie 2 : Fibonacci ==\n");
    memo_init(); nb_appels = 0;
    verifier("fib_memo(10)", fib_memo(10), 55);
    nb_appels = 0;
    verifier("fib_tab(10)", fib_tab(10), 55);
    printf("\n%4s | %10s | %14s | %12s | %12s | %s\n", "n", "fib(n)", "appels naïf", "appels memo", "additions tab", "temps naïf (ms)");
    for (k = 0; k < 4; k++) {
        n = tailles[k];
        nb_appels = 0; t0 = clock(); r = fib_naif(n); ms = 1000.0 * (clock() - t0) / CLOCKS_PER_SEC;
        printf("%4d | %10ld | %14ld |", n, r, nb_appels);
        memo_init(); nb_appels = 0; fib_memo(n);
        printf(" %12ld |", nb_appels);
        nb_appels = 0; fib_tab(n);
        printf(" %12ld | %.0f\n", nb_appels, ms);
    }
}

void partie3(void) {
    int poids1[4] = {1, 3, 4, 5}, valeur1[4] = {1, 4, 5, 7}, choisi[4], i;
    int poids2[3] = {10, 20, 30}, valeur2[3] = {60, 100, 120};
    printf("== Partie 3 : le sac à dos 0/1 ==\n");
    printf("Exemple du cours : 4 objets (1,1) (3,4) (4,5) (5,7), capacité 7\n");
    verifier("valeur maximale", sac_a_dos(4, 7, poids1, valeur1), 9);
    afficher_table(4, 7);
    for (i = 0; i < 4; i++) choisi[i] = 0;
    reconstruire(4, 7, poids1, choisi);
    printf("objets choisis (TODO 6) :");
    for (i = 0; i < 4; i++) if (choisi[i]) printf(" %d", i + 1);
    printf("   (attendu : 2 3)\n");
    printf("glouton valeur/poids : %d\n", sac_glouton(4, 7, poids1, valeur1));
    printf("\nCas A, B, C : sac de 50 kg\n");
    verifier("valeur maximale", sac_a_dos(3, 50, poids2, valeur2), 220);
    printf("glouton valeur/poids : %d\n", sac_glouton(3, 50, poids2, valeur2));
}

void partie4(void) {
    printf("== Partie 4 : distance d'édition ==\n");
    verifier("chat -> chats", dist_edition("chat", "chats"), 1);
    verifier("chein -> chien", dist_edition("chein", "chien"), 2);
    verifier("kitten -> sitting", dist_edition("kitten", "sitting"), 3);
    verifier("chat -> chien", dist_edition("chat", "chien"), 3);
}

int main(void) {
    partie1();

    /* Au fil du TP, activez les parties suivantes une par une (supprimez les marques de commentaire) : */
    /* printf("\n"); partie2(); */
    /* printf("\n"); partie3(); */
    /* printf("\n"); partie4(); */
    return 0;
}
