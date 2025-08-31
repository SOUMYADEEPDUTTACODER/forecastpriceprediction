import numpy as np
import scipy.linalg
print("NumPy:", np.__version__)
print("SciPy:", scipy.__version__)
print(scipy.linalg.lapack._flapack)  # should not error
