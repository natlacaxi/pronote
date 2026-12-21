function m = moyenne(notes, coefs)
% Exemple : moyenne([14 16 9], [2 1 1])
  assert(numel(notes) == numel(coefs) && sum(coefs) > 0, 'Entrées invalides');
  m = sum(notes(:) .* coefs(:)) / sum(coefs);
end
