import sys; sys.dont_write_bytecode=True
import importlib,os,base
for m in ['p_cover','p_lastfour','p_managers','p_seasons','p_trades','p_records','p_rivals','p_whatif','p_drafts','p_passports','p_ledger','p_honours','p_quiz']:
    if os.path.exists(os.path.join(base.HERE,m+'.py')): importlib.import_module(m).build()
print('stickers',base._n[0])
